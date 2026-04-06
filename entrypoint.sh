#!/bin/sh
set -e

for i in $(env | grep '^NEXT_PUBLIC_'); do
  key=$(echo "$i" | cut -d '=' -f 1)
  value=$(echo "$i" | cut -d '=' -f 2-)
  safe_value=$(printf '%s\n' "$value" | sed 's/[&/\]/\\&/g')
  echo "Replacing: $key=$value"
  find /src/.next \
    -type f \( -name '*.js' -o -name '*.html' -o -name '*.json' \) \
    -exec sed -i "s|${key}|${safe_value}|g" '{}' +
done

exec "$@"
