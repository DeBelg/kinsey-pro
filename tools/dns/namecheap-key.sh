#!/bin/zsh
# Store the Namecheap API key in the macOS Keychain (service "namecheap-api").
# The key is typed into the hidden Keychain prompt; it is never shown, logged or written to a file.
set -eu
print "Namecheap API key → macOS Keychain"
print "(Namecheap: Profile → Tools → Business & Dev Tools → API Access)\n"
print -n "Namecheap username: "
read NC_USER
case "$NC_USER" in
  "" | *[!A-Za-z0-9._-]*) print "Username: letters, digits, . _ - only."; exit 1 ;;
esac
print "\nPaste the API key at the prompt below (hidden, asked twice):"
security add-generic-password -U -a "$NC_USER" -s namecheap-api -l "Namecheap API key" -w
print "\nSaved in Keychain as 'namecheap-api' for $NC_USER. You can close this window."
