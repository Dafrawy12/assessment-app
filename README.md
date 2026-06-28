# SocialFeed — React Native App

A social mobile app built with **Expo Go** and **TypeScript**, consuming the [GoRest](https://gorest.co.in/) public API.

---

## Screens

| Home | Post Detail |
|------|-------------|
| List of posts with avatar, name, title, body preview | Full post + list of comments |


---

## Tech Stack

| Tool | Why |
|------|-----|
| **Expo Go** | Zero-config dev — scan QR code and run on real device instantly |
| **TypeScript** | Type-safe API responses, props, and navigation params |
| **React Navigation (native-stack)** | Platform-native navigation animations, standard in RN ecosystem |
| No UI library | Built from scratch with `StyleSheet` — full design control, no bloat |

---

## Folder Structure

```
assessment-app/
├── App.tsx                        # Entry point, navigation setup
├── src/
│   ├── types.ts                   # Post, Comment, User, navigation types
│   ├── api.ts                     # All GoRest API calls (fetchPosts, fetchUser, fetchComments)
│   ├── components/
│   │   ├── Avatar.tsx             # Initials + deterministic color circle
│   │   ├── PostCard.tsx           # Tappable post card with user fetch + cache
│   │   └── CommentCard.tsx        # Comment card (name comes directly from API)
│   └── screens/
│       ├── HomeScreen.tsx         # FlatList of posts + pull-to-refresh + error state
│       └── PostDetailScreen.tsx   # Full post + comments list in one scroll
```

---

## Architecture Decisions

### API Layer (`src/api.ts`)
All network calls are in one file — clean, easy to find and change.

### User Fetching Strategy
Posts return a `user_id` but no name. To show real names and avatars, `PostCard` calls `fetchUser(user_id)` internally. A **module-level Map** (`userCache`) acts as a simple in-memory cache:
- If two posts share the same `user_id`, only **one** HTTP request fires
- The cache lives for the whole app session
- No external library needed

Comments already include `name` directly — no extra call needed.

### Avatars
No avatar URLs exist in the API. `Avatar.tsx` generates initials (`"Gati Nayar" → "GN"`) and picks a color deterministically from the name using a hash function — same name always gets the same color.

### Infinite Scroll
`HomeScreen` uses `FlatList`'s `onEndReached` prop to load the next page when the user scrolls to 50% from the bottom. A `hasMore` flag stops further requests once GoRest returns fewer than 20 posts (meaning we've hit the last page). Pull-to-refresh resets back to page 1.

### Single Scrollable Detail Screen
`PostDetailScreen` uses a single `FlatList` with `ListHeaderComponent` for the post. This means the post and its comments scroll together as one natural unit, rather than having a fixed post with a separate inner scroll.

---

## API Endpoints Used

```
GET https://gorest.co.in/public/v2/posts?per_page=20&page={n}  → paginated list of posts
GET https://gorest.co.in/public/v2/users/{id}                  → user name + email
GET https://gorest.co.in/public/v2/comments?post_id={id}       → comments for a post
```

---

## Setup & Running

### Prerequisites
- Node.js 18+
- Expo Go app installed on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Steps

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd assessment-app

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Start the dev server
npx expo start

# 4. Scan the QR code with Expo Go (Android) or Camera app (iOS)
```

> **Note:** `--legacy-peer-deps` is needed because React Navigation hasn't updated its peer dependency declarations for React 18.3 yet, but it works correctly with it.

---


## Screenshots

![alt text](<WhatsApp Image 2026-06-28 at 7.24.21 AM-1.jpeg>) ![alt text](<WhatsApp Image 2026-06-28 at 7.24.21 AM (1)-1.jpeg>)
