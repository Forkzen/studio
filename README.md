# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Setting up the Google Maps API Key

To use the parking map feature, you need a Google Maps API key.

1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Create a new project or select an existing one.
3.  Enable the "Maps JavaScript API".
4.  Create an API key in the "Credentials" section.
5.  Copy the API key and paste it into the `.env` file in this project:

    ```
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="YOUR_API_KEY_HERE"
    ```
