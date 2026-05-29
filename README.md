# GLaDOS Terminal Web UI

A full-blown Aperture Science styled terminal to talk to GLaDOS.

## Features

- **Aperture Science Theme**: Meticulously designed to fit the Portal aesthetic.
- **Terminal Interface**: Command-line style interaction.
- **GLaDOS Voice**: Communicates with a remote endpoint to get GLaDOS's spoken responses.
- **Responsive Design**: Works on desktops, tablets, and mobile devices.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   Create a `.env` file in the root directory and add the following:
   ```env
   NEXT_PUBLIC_GLADOS_ENDPOINT=your_endpoint_url
   ```
   The endpoint should accept a `POST` request with `input` and `Voice` (set to `glados`) parameters and return an MP3 file.

3. **Run the Application**:
   ```bash
   npm run dev
   ```

## Open Source

This project is open source and designed for the enrichment of all test subjects.

---
*Cake and grief counseling will be available at the conclusion of the test.*
