/** Legal page text for hyodo.linkedspaces.com (en). Copied verbatim from pocketverse src/server/homewatch/pages (HOME-58); keep the two in sync. */
export const PRIVACY = String.raw`# Hyodo Privacy Policy

_Last updated: December 8, 2026_ · [한국어](/homewatch/privacy?lang=ko) · [Terms](/homewatch/terms) · [Support](/homewatch/support)

Hyodo is operated by LinkedSpaces LLC ("we", "us"). It helps a family know that someone living alone is OK at home. It is built to share as little as possible.

## The short version

- Your family sees **home or away**, **when the phone was last used**, and **phone health** (battery, location permission). Location is only ever "home" or "away", worked out on your phone with a geofence around the home point. We never share where you are as a position or on a map.
- Hyodo has a **family room** that everyone who joined with your family code can see. Typed messages and voice notes in it are kept for **7 days**, then deleted.
- Profile photos are kept until you remove them or delete your account.
- We **never** share your calls or anything you do in other apps.
- Separately, our team keeps a record of **how Hyodo itself is used** (for example, which screens you open and when you knock) for up to 180 days, to fix problems and improve the app.
- No ads. We don't track you across other companies' apps or websites, and we don't sell or share your data.
- You can delete everything in the app from **Settings → Delete my data**.

## What we collect and why

| Data | Why |
|---|---|
| **Home location.** The point you set as home and a 120 m circle around it. The watched phone uses this geofence for the home inactivity alert, in the background, and is told only when it enters or leaves the circle. We don't record a location history. | To tell whether the watched phone is home or away. Only "home" or "away" is shown to your family, never the coordinates or a position. |
| **Home / away and arrive / leave times** | To show your family whether you're home, and to send the arrive and leave notes they turned on. |
| **Last phone use time.** Unlock or lock, and opening the app. | To notice a long quiet stretch at home and alert your family. We see only *when*, never *what* you did. |
| **Phone health.** Battery level, charging, location and notification permission, app version. | To tell your family when Hyodo can't do its job, for example because the phone is dead or location is off. |
| **Names you enter** | To show "Mom" or "Alex" to the other person. |
| **Knocks** | The latest knock, and whether it was seen. A knock can carry a few words. |
| **Family room messages.** Typed messages (up to 80 letters) and voice notes you send in your family room. | So the people in your family can read and hear them. Visible to every member of your family code, and to no one else. |
| **Profile photo** (optional) | So your family sees your face next to your name. |
| **App usage.** What you do in Hyodo: opening and closing the app, which screens you view, knocks and "I'm here" taps, sharing your family code, settings you change, your answers to permission prompts, and notifications you tap. Each with the time and app version. | So our team can see how Hyodo is used, find problems, and improve it. Never shown to your family. |
| **Device details.** Phone model and maker, operating system version, language and region setting, and time zone. | To find problems that affect certain phones or versions. |
| **Device account and push token** | An anonymous account for this phone (a random ID) and the token used to deliver notifications. The ID also groups the app usage above by phone. No email, phone number, or password. |

## Who can see it

- **Your family:** only what's in the short version, including the family room and your profile photo, and only people connected with your family code.
- **Our team:** app usage, device details, and your family's status, together with your device ID, the names you entered, and your family code, in an internal dashboard. We use it only to support and improve Hyodo. It never shows your home location.
- **Service providers:** our server host (Heroku / MongoDB) stores the data for us. Apple and Google deliver notifications.
- We don't share data with anyone else, we don't sell it, and we don't use it for advertising.

## How long we keep it

- **Family room messages, typed messages and voice notes:** 7 days after they are sent, then deleted automatically.
- **Knock words:** until the next knock, or for 12 hours, whichever comes first.
- **Profile photos:** until you replace or remove them, leave your family, delete your data, or your family is deleted.
- **Family status:** only the current state, overwritten as things change. When everyone leaves a family, the family is deleted. When the watched person leaves, their home location, name and status are cleared right away.
- **App usage:** up to 180 days, then deleted automatically.
- **Which days each phone used Hyodo:** up to 400 days, to count how many people come back.
- Totals that don't identify anyone, such as how many knocks were sent on a day, may be kept longer.

## Deleting your data

- **Settings → Delete my data** removes your account, your family link, your family room messages and voice notes, your profile photo, your app usage history, and your data from our server and your phone.
- Uninstalling the app stops all collection.
- You can also email us to ask for deletion.

## Profile photos

Hyodo lets you add a profile photo. It is optional, and you can skip it. Camera and photo library access is used only for this.

- **What we collect:** a photo you choose from your library or take with the camera. We remove the location data stored in the photo (EXIF) before we keep it.
- **Who sees it:** only people in your own family. It is never shown to anyone outside your family, and there is no public link to it. Our team's dashboard shows only whether you have a photo (yes or no), never the photo itself.
- **Where it is stored:** privately on our server, and sent only to members of your family.
- **How long we keep it:** until you replace or remove it, leave your family, use **Settings → Delete my data**, or your family is deleted. It is deleted at that time.

## Children

Hyodo is not directed to children under 13.

## Contact

Questions or deletion requests: **yoobin@linkedspaces.com**

Changes to this policy will be posted on this page.
`;

export const TERMS = String.raw`# Hyodo Terms of Service

_Last updated: December 8, 2026_ · [한국어](/homewatch/terms?lang=ko) · [Privacy Policy](/homewatch/privacy) · [Support](/homewatch/support)

Hyodo is provided by LinkedSpaces LLC ("we", "us"). By using Hyodo, you agree to these terms. If you don't agree, please don't use the app.

## What Hyodo is, and isn't

Hyodo is a **peace-of-mind tool** for families. It tells a family member when a phone has been quiet at home for longer than they chose (the home inactivity alert), and it gives your family a private room for knocks, short typed messages and voice notes. Messages and voice notes in the family room are kept for 7 days, then deleted.

**Hyodo is not an emergency service or a medical device.**
- It doesn't call emergency services.
- It doesn't detect falls or health problems.
- It can miss or delay alerts. That can happen if the phone is off, out of battery or offline, if location or notifications are turned off, or because of carrier, Apple, Google or server problems.

If you think someone is in danger, call them or call your local emergency number. Don't wait for Hyodo.

## Consent

- The person whose phone is watched must know about it and agree.
- Use Hyodo only with someone who chose to share their status with you.
- Don't install it on another person's phone without their permission.
- Either person can stop at any time with **Settings → Delete my data**.

## Your responsibilities

- Keep the app installed, location set to "Always", and notifications on, so the home inactivity alert can work.
- Share your family code only with people you trust. Everyone with the code can see the family room.
- Don't misuse the service: no spamming knocks, messages or voice notes, nothing unlawful or abusive, no trying to access other families, no interfering with the servers.

## The service

- Hyodo 1.0 is free.
- We may change, pause or end features. If paid features come later, they'll be clearly marked, and we won't charge you without your agreement.
- We may suspend access that breaks these terms.

## Your data

How we handle data is described in the [Privacy Policy](/homewatch/privacy). You can delete your data at any time in the app.

## No warranty, and limits on liability

- Hyodo is provided "as is", without warranties of any kind.
- As far as the law allows, we aren't liable for harm or losses caused by missed, late or incorrect alerts, or by not being able to use the service.
- Nothing in these terms limits rights you have under consumer law that can't be waived.

## Ownership and governing law

Hyodo, its content, and its features are owned by LinkedSpaces LLC. These terms are governed by the laws of the State of California, without regard to its conflict-of-law rules.

## Changes

We may update these terms. If the changes are significant, we'll let you know in the app. Using Hyodo after an update means you accept the new terms.

## Contact

**yoobin@linkedspaces.com**
`;

export const SUPPORT = String.raw`# Hyodo Support

_Last updated: December 8, 2026_ · [한국어](/homewatch/support?lang=ko) · [Privacy Policy](/homewatch/privacy) · [Terms](/homewatch/terms)

**Contact:** **yoobin@linkedspaces.com**. Write to us about anything below, or to ask for your data to be deleted. We reply within a few business days.

## How it works

**How does it work?** The person who lives alone installs Hyodo and sets their home. A family member installs it too and enters the 6-character family code. If the phone sits unused at home longer than the limit you pick, the family member gets the home inactivity alert.

**Does it track my location?** No. Hyodo only knows whether the phone is inside the home circle. Family members see "home" or "away", never a place or a position.

**What's the family room?** A private room shared by everyone who joined with your family code. You can send typed messages (up to 80 letters) and short voice notes. They stay in the room for 7 days, then are deleted automatically. No one outside your family can see them.

**What's a knock?** One tap that says "thinking of you." The other person sees it and can knock back. 💜 A knock can carry a few words.

**Profile photo.** Optional. You can add, change or remove it in Settings. It is shown only to your family and kept until you remove it or delete your data.

## Troubleshooting

**I'm not getting alerts.** On the family member's phone, check Settings → Notifications → Hyodo. On the watched phone, location must be set to **Always** with **Precise** on, because the home inactivity alert needs it.

**It says "phone not reporting".** The watched phone may be off, out of battery, or offline. Hyodo tells you this so silence never looks like "all fine".

## Deleting your data

**How do I delete my data?** Open Hyodo, then **Settings → Delete my data**. This removes your account, your family link, your family room messages and voice notes, your profile photo and your app usage history from our server, and your data from your phone. It can't be undone.

If you can't open the app, email **yoobin@linkedspaces.com** from the address you use and tell us your family code. We will delete the data and confirm by email.
`;
