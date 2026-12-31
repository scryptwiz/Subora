#!/bin/sh
# Runs Maestro, falling back to Homebrew's Java 17 when JAVA_HOME is not set.
set -e

if ! command -v maestro >/dev/null 2>&1; then
  echo "Maestro is not installed. See \"End-to-end tests\" in README.md." >&2
  exit 1
fi

if [ -z "$JAVA_HOME" ] && command -v brew >/dev/null 2>&1; then
  brew_java="$(brew --prefix)/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home"
  if [ -d "$brew_java" ]; then
    export JAVA_HOME="$brew_java"
  fi
fi

exec maestro "$@"
