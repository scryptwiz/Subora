import {
  mergePreferredUsernameIntoUnsafeMetadata,
  preferredUsernameFromUnsafeMetadata,
  profileDisplayName,
} from "@/lib/profile-display-name";
import { isClerkAPIResponseError, useUser } from "@clerk/expo";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useRef, useState } from "react";
import { Alert } from "react-native";

type ClerkUserImage = {
  setProfileImage?: (args: {
    file: { uri: string; name: string; type: string } | FormData;
  }) => Promise<unknown>;
};

export function useEditProfile(visible: boolean, onClose: () => void) {
  const { user, isLoaded } = useUser();
  const [username, setUsername] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [pickedUri, setPickedUri] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const hydratedUserId = useRef<string | null>(null);

  useEffect(() => {
    if (!visible) {
      hydratedUserId.current = null;
      return;
    }
    if (!user) return;
    if (hydratedUserId.current === user.id) return;
    hydratedUserId.current = user.id;
    setUsername(
      preferredUsernameFromUnsafeMetadata(user.unsafeMetadata) ||
        user.username ||
        "",
    );
    setFirstName(user.firstName ?? "");
    setLastName(user.lastName ?? "");
    setPickedUri(null);
  }, [visible, user]);

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert(
        "Photos",
        "Allow photo library access to change your profile picture.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.85,
    });

    if (result.canceled || !result.assets[0]) return;
    setPickedUri(result.assets[0].uri);
  };

  const handleSave = async () => {
    if (!user || saving) return;
    const usernameTrimmed = username.trim();
    if (!usernameTrimmed) {
      Alert.alert("Username required", "Add a username before saving.");
      return;
    }
    setSaving(true);
    try {
      await user.update({
        firstName: firstName.trim() || undefined,
        lastName: lastName.trim() || undefined,
        unsafeMetadata: mergePreferredUsernameIntoUnsafeMetadata(
          user.unsafeMetadata,
          usernameTrimmed,
        ),
      });

      if (pickedUri) {
        const ext = pickedUri.split(".").pop()?.toLowerCase();
        const mime =
          ext === "png"
            ? "image/png"
            : ext === "webp"
              ? "image/webp"
              : "image/jpeg";
        const fileName =
          ext === "png" || ext === "webp" ? `avatar.${ext}` : "avatar.jpg";

        const withImage = user as unknown as ClerkUserImage;
        if (typeof withImage.setProfileImage === "function") {
          await withImage.setProfileImage({
            file: { uri: pickedUri, name: fileName, type: mime },
          });
        } else {
          Alert.alert(
            "Photo not updated",
            "Your name was saved. This build could not upload a new profile photo.",
          );
        }
      }

      await user.reload();
      onClose();
    } catch (e) {
      const msg = isClerkAPIResponseError(e)
        ? (e.errors?.[0]?.longMessage ?? e.errors?.[0]?.message)
        : e instanceof Error
          ? e.message
          : "Could not update profile.";
      Alert.alert("Update failed", msg ?? "Try again.");
    } finally {
      setSaving(false);
    }
  };

  const displayName =
    user
      ? profileDisplayName({
          unsafeMetadata: mergePreferredUsernameIntoUnsafeMetadata(
            user.unsafeMetadata,
            username,
          ),
          username: user.username,
          firstName,
        })
      : "";

  return {
    user,
    isLoaded,
    username,
    setUsername,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    pickedUri,
    saving,
    pickImage,
    handleSave,
    displayName,
    previewUri: pickedUri ?? user?.imageUrl ?? null,
  };
}
