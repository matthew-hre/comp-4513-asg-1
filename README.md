# COMP 4513 - Assignment #1

## Disclaimer

> None of the core source code in this repository has been AI generated. Some of the documentation and the initial Nix flake were authored by AI, and a RAG (Retrieval Augmented Generation) model was used to assist with details regarding Bun's SQLite driver. Some mild tab completion was used, but nothing beyond what an LSP could reasonably provide.

## Overview

This is a NodeJS REST API that serves data regarding songs, artists, and genres from around 2016 to 2019. It uses an SQLite database for storage and provides various endpoints for filtering, sorting, and analytical averages.

## Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/matthew-hre/comp-4513-asg-1.git
   cd comp-4513-asg-1
   ```

2. Install dependencies:

   > A couple notes here:
   >
   > 1. I run NixOS as my main OS, so I use Nix for development environments. If you don't use Nix, you can skip the `nix develop` step.
   > 2. I use `bun` over `npm`, as I find it's faster, I like it's sqlite driver, and it plays nicer on my system.
   > 3. There is an `.envrc` file for `direnv` to automatically load the development environment. If you don't know what that is, you can ignore it.

   ```bash
   nix develop
   bun install
   ```

3. Run the server:

   ```bash
   bun dev
   ```

## Database Schema

### artists

| Column           | Type        |
| ---------------- | ----------- |
| artist_id        | int         |
| artist_name      | string      |
| artist_type_id   | int         |
| artist_image_url | url         |
| spotify_url      | url         |
| spotify_desc     | url or null |

### genres

| Column     | Type   |
| ---------- | ------ |
| genre_id   | int    |
| genre_name | string |

### types

| Column    | Type   |
| --------- | ------ |
| type_id   | int    |
| type_name | string |

**Type mapping:** 1 = band, 2 = duo, 3 = solo, 4 = trio

### songs

| Column       | Type   |
| ------------ | ------ |
| song_id      | int    |
| title        | string |
| artist_id    | int    |
| genre_id     | int    |
| year         | int    |
| bpm          | int    |
| energy       | int    |
| danceability | int    |
| loudness     | int    |
| liveness     | int    |
| valence      | int    |
| duration     | int    |
| acousticness | int    |
| speechiness  | int    |
| popularity   | int    |

### playlists

| Column      | Type |
| ----------- | ---- |
| id          | int  |
| playlist_id | int  |
| song_id     | int  |

### sqlite_sequence

| Column | Type   |
| ------ | ------ |
| name   | string |
| seq    | int    |

## Test Cases

> **Note:** For the `/api/mood/coffee` route, songs with an `acousticness` value of 0 are assigned a score of 0 (rather than dividing by zero).

- [/api/artists](https://comp-4513-asg-1.matthew-hre.com/api/artists)
- [/api/artists/129](https://comp-4513-asg-1.matthew-hre.com/api/artists/129)
- [/api/artists/sdfjkhsdf](https://comp-4513-asg-1.matthew-hre.com/api/artists/sdfjkhsdf)
- [/api/artists/averages/129](https://comp-4513-asg-1.matthew-hre.com/api/artists/averages/129)
- [/api/genres](https://comp-4513-asg-1.matthew-hre.com/api/genres)
- [/api/songs](https://comp-4513-asg-1.matthew-hre.com/api/songs)
- [/api/songs/sort/artist](https://comp-4513-asg-1.matthew-hre.com/api/songs/sort/artist)
- [/api/songs/sort/year](https://comp-4513-asg-1.matthew-hre.com/api/songs/sort/year)
- [/api/songs/sort/duration](https://comp-4513-asg-1.matthew-hre.com/api/songs/sort/duration)
- [/api/songs/1010](https://comp-4513-asg-1.matthew-hre.com/api/songs/1010)
- [/api/songs/sjdkfhsdkjf](https://comp-4513-asg-1.matthew-hre.com/api/songs/sjdkfhsdkjf)
- [/api/songs/search/begin/love](https://comp-4513-asg-1.matthew-hre.com/api/songs/search/begin/love)
- [/api/songs/search/begin/sdjfhs](https://comp-4513-asg-1.matthew-hre.com/api/songs/search/begin/sdjfhs)
- [/api/songs/search/any/love](https://comp-4513-asg-1.matthew-hre.com/api/songs/search/any/love)
- [/api/songs/search/year/2017](https://comp-4513-asg-1.matthew-hre.com/api/songs/search/year/2017)
- [/api/songs/search/year/2027](https://comp-4513-asg-1.matthew-hre.com/api/songs/search/year/2027)
- [/api/songs/artist/149](https://comp-4513-asg-1.matthew-hre.com/api/songs/artist/149)
- [/api/songs/artist/7834562](https://comp-4513-asg-1.matthew-hre.com/api/songs/artist/7834562)
- [/api/songs/genre/115](https://comp-4513-asg-1.matthew-hre.com/api/songs/genre/115)
- [/api/playlists](https://comp-4513-asg-1.matthew-hre.com/api/playlists)
- [/api/playlists/3](https://comp-4513-asg-1.matthew-hre.com/api/playlists/3)
- [/api/playlists/35362](https://comp-4513-asg-1.matthew-hre.com/api/playlists/35362)
- [/api/mood/dancing/5](https://comp-4513-asg-1.matthew-hre.com/api/mood/dancing/5)
- [/api/mood/dancing/500](https://comp-4513-asg-1.matthew-hre.com/api/mood/dancing/500)
- [/api/mood/dancing/ksdjf](https://comp-4513-asg-1.matthew-hre.com/api/mood/dancing/ksdjf)
- [/api/mood/happy/8](https://comp-4513-asg-1.matthew-hre.com/api/mood/happy/8)
- [/api/mood/happy](https://comp-4513-asg-1.matthew-hre.com/api/mood/happy)
- [/api/mood/coffee/10](https://comp-4513-asg-1.matthew-hre.com/api/mood/coffee/10)
- [/api/mood/studying/15](https://comp-4513-asg-1.matthew-hre.com/api/mood/studying/15)
