# Xen Lite Black --- Smart Watch Landing Page

A modern, dark-themed product landing page for the **Xen Lite Black**
smartwatch. Built with reusable React components, Tailwind CSS, and
Framer Motion, the experience combines product storytelling, video
showcases, feature highlights, and responsive navigation.

## Features

-   Responsive navigation with mobile menu
-   Cinematic product video showcase with playback and mute controls
-   Data-driven product feature cards with animated reveals
-   Centered product video presentation
-   Final call-to-action section and branded footer
-   Reduced-motion support for feature animations

## Components

  -----------------------------------------------------------------------
  Component                           Description
  ----------------------------------- -----------------------------------
  `Header.jsx`                        Brand logo, navigation links, and
                                      responsive mobile menu

  `CinematicHeroSection.jsx`          Background video, product
                                      messaging, calling highlights, and
                                      video controls

  `FeatureSection.jsx`                Product feature cards with SVG
                                      icons and Framer Motion animations

  `CenteredVideoShowcase.jsx`         Product video in a framed,
                                      responsive layout

  `FinalCTA.jsx`                      Closing call-to-action

  `Footer.jsx`                        Brand logo, navigation, and
                                      copyright
  -----------------------------------------------------------------------

## Shared Data

The components use `../data/smartwatchData.js` for shared content and
assets.

Main exports:

-   `smartwatch` --- brand, product, and final CTA content
-   `smartwatchLogo` --- logo asset
-   `navigationLinks` --- header and footer navigation
-   `smartwatchMedia` --- product poster image
-   `productFeatureHighlights` --- feature-card content and icon names

The showcase components receive section content through props. Keep the
data structure and asset paths consistent with the components.

## Video Setup

The cinematic showcase uses a muted, looping, inline background video
with autoplay. It includes play/pause and mute controls.

The centered showcase uses the browser's native video controls.

Ensure all video and poster paths are valid. Use optimized MP4 files and
test playback on desktop and mobile browsers.

## Tech Stack

-   React
-   Tailwind CSS
-   Framer Motion
-   HTML5 Video


## Styling

The components combine Tailwind utility classes with custom CSS classes.
Make sure the global stylesheet defines the required component styles
and these CSS variables:


Adjust the values to match the project's brand palette.

## Before Deployment

-   Verify shared data exports and component props.
-   Check all image, logo, poster, and video paths.
-   Confirm navigation links point to existing section IDs.
-   Test video controls and autoplay behaviour.
-   Check mobile navigation and responsive layouts.
-   Test keyboard accessibility and reduced-motion behaviour.
-   Resolve console errors and missing assets.

## Project Note

This documentation describes the six supplied JSX components. Confirm
the full project structure, `package.json`, data module, and global
styles before deployment.

