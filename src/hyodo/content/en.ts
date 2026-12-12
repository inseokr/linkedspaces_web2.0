/** Legal page text for hyodo.linkedspaces.com (en). Mirrors pocketverse src/server/homewatch/pages (HOME-58, location-free wording HOME-72); keep the two in sync. */
import {
  BACKUP_RETENTION_DAYS,
  LAST_UPDATED,
  LOCATION_DELETED_ON,
} from "@/hyodo/lib/site";

export const PRIVACY = String.raw`# Hyodo Privacy Policy

_Last updated: ${LAST_UPDATED}_ · [한국어](/homewatch/privacy?lang=ko) · [Terms](/homewatch/terms) · [Support](/homewatch/support)

Hyodo is operated by LinkedSpaces LLC ("we", "us"). It helps a family know that someone living alone is OK. It is built to share as little as possible.

## The short version

- **Hyodo doesn't use location.** It doesn't ask for location permission, doesn't know where a phone is, and never shows a place, a position, a map, or whether someone is home or away.
- Your family sees **how her day is going**: whether she is up, active, quiet, out or asleep, **when her phone was last used**, and **phone health** (battery, charging). This comes only from **phone use, steps, charging, and her hellos** in the family room.
- If her phone has been quiet for a long time, **Hyodo asks her first**. Her family is alerted only if she doesn't answer.
- Hyodo has a **family room** that everyone who joined with your family code can see. Typed messages and voice notes in it are kept for **7 days**, then deleted.
- Profile photos are kept until you remove them or delete your account.
- We **never** share your calls or anything you do in other apps.
- Separately, our team keeps a record of **how Hyodo itself is used** (for example, which screens you open and when you knock) for up to 180 days, to fix problems and improve the app.
- No ads. We don't track you across other companies' apps or websites, and we don't sell or share your data.
- You can delete everything in the app from **Settings → Delete my data**.

## How the watch works, and what it uses

Hyodo looks at a few signals, from strongest to weakest. Any one of them tells Hyodo she is fine and restarts the quiet timer.

1. **Hello.** Anything she posts to the family room: a one-tap reply, a voice note, a written reply, "I'm OK", "Ask someone to call me" or "I'm going out".
2. **Phone use.** The phone being unlocked, Hyodo being opened, or the phone being unlocked when Hyodo checks. We see only *when*, never *what* you did.
3. **Steps.** The step count from the phone's motion sensor (Motion & Fitness on iPhone, Physical activity on Android). It is optional. If you say no, Hyodo still works from phone use, charging and hellos.
4. **Charging.** The phone being plugged in or unplugged.

If none of these happens for longer than the **quiet limit** your family chose, Hyodo **asks her first**: her phone shows "Are you OK?" with "I'm OK" and "Ask someone to call me". If she doesn't answer within the wait time your family chose, her family is alerted. Any signal, such as using her phone or walking, also counts as an answer.

**"I'm going out."** She can tap this, with a rough return time, so nobody is alerted while she is away from her phone. Her family sees "Out". This is something she tells Hyodo herself. It isn't worked out from her location. Hyodo keeps only a running total of her steps while she is out, and a few recent morning step counts to tell when she is up.

**Sleeping hours.** Hyodo learns her usual sleeping hours from when her phone is still at night. It keeps a short summary of each of the last **14 nights** (when her phone went still, when it woke, and when she got up) and uses the last 14 to set her sleeping hours once there are enough nights. Her family can change the hours at any time, and what they set wins. Quiet time doesn't count against her while she sleeps. We don't keep a log of each signal.

## What we collect and why

| Data | Why |
|---|---|
| **Phone use, steps, charging.** *When* the phone was unlocked or opened, step counts in 5-minute groups (optional), and when it was plugged in or unplugged. | To tell whether her day is going as usual, and to ask her first and alert her family if it is quiet for too long. We see only *when*, never *what* you did. We never receive routes or places. Steps are shown to the family only as part of "active". |
| **"I'm going out" and its return time** | So nobody is alerted while she is out, and her family sees "Out". |
| **Sleeping hours and the last 14 nights.** For each night, when the phone went still, when it woke, and when she got up. | To learn her sleeping hours, to avoid alerts while she sleeps, and to tell her family when she is up. |
| **Phone health.** Battery level, charging, notification and motion permission, app version. | To tell your family when Hyodo can't do its job, for example because the phone is dead or notifications are off. |
| **Names you enter** | To show "Mom" or "Alex" to the other person. |
| **Knocks** | The latest knock, and whether it was seen. A knock can carry a few words. |
| **Family room messages.** Typed messages (up to 80 letters) and voice notes you send in your family room, including hellos. | So the people in your family can read and hear them. Visible to every member of your family code, and to no one else. |
| **Profile photo** (optional) | So your family sees your face next to your name. |
| **App usage.** What you do in Hyodo: opening and closing the app, which screens you view, knocks and "I'm here" taps, sharing your family code, settings you change, your answers to permission prompts, and notifications you tap. Each with the time and app version. | So our team can see how Hyodo is used, find problems, and improve it. Never shown to your family. |
| **Device details.** Phone model and maker, operating system version, language and region setting, and time zone. | To find problems that affect certain phones or versions, and to read her sleeping hours in her own time zone. |
| **Device account and push token** | An anonymous account for this phone (a random ID) and the token used to deliver notifications. The ID also groups the app usage above by phone. No email, phone number, or password. |

## Location

Hyodo doesn't use location. The app doesn't request location permission, and it doesn't use GPS, Wi-Fi or cell towers to find where you are. Earlier versions let the watched person set a home point on a map. **Those stored home locations were deleted on ${LOCATION_DELETED_ON}**, together with the home or away history that went with them. Any location setting still left on your phone from an older version stops working once you update, and anything an older version still sends is ignored and not stored.

[PLACEHOLDER, owner to confirm before release: Deleted home locations may remain in encrypted database backups for up to ${BACKUP_RETENTION_DAYS}, then expire.]

## Who can see it

- **Your family:** only what's in the short version, including the family room and your profile photo, and only people connected with your family code.
- **Our team:** app usage, device details, and your family's status, together with your device ID, the names you entered, and your family code, in an internal dashboard. We use it only to support and improve Hyodo. It shows only counts for night summaries and steps, never the details.
- **Service providers:** our server host (Heroku / MongoDB) stores the data for us. Apple and Google deliver notifications.
- We don't share data with anyone else, we don't sell it, and we don't use it for advertising.

## How long we keep it

- **Family room messages, typed messages and voice notes:** 7 days after they are sent, then deleted automatically.
- **Knock words:** until the next knock, or for 12 hours, whichever comes first.
- **Profile photos:** until you replace or remove them, leave your family, delete your data, or your family is deleted.
- **Night summaries:** the last 14 nights only. Older nights are replaced as new ones are added, and all are deleted with the family.
- **Steps:** only a running total while she is out, and a few recent morning step counts. We don't keep a day-by-day step history.
- **Family status:** only the current state, overwritten as things change. When everyone leaves a family, the family is deleted. When the watched person leaves, their name, status and night summaries are cleared right away.
- **App usage:** up to 180 days, then deleted automatically.
- **Which days each phone used Hyodo:** up to 400 days, to count how many people come back.
- **Backups:** see the Location section above.
- Totals that don't identify anyone, such as how many knocks were sent on a day, may be kept longer.

## Deleting your data

- **Settings → Delete my data** removes your account, your family link, your family room messages and voice notes, your profile photo, your night summaries, your app usage history, and your data from our server and your phone.
- Uninstalling the app stops all collection.
- You can also email us to ask for deletion.

## Profile photos

Hyodo lets you add a profile photo. It is optional, and you can skip it. Camera and photo library access is used only for this.

- **What we collect:** a photo you choose from your library or take with the camera. We remove the data stored inside the photo (EXIF), including any place it was taken, before we keep it.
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

_Last updated: ${LAST_UPDATED}_ · [한국어](/homewatch/terms?lang=ko) · [Privacy Policy](/homewatch/privacy) · [Support](/homewatch/support)

Hyodo is provided by LinkedSpaces LLC ("we", "us"). By using Hyodo, you agree to these terms. If you don't agree, please don't use the app.

## What Hyodo is, and isn't

Hyodo is a **peace-of-mind tool** for families. It notices when a phone has been quiet for longer than your family chose, asks the person first, and tells the family only if she doesn't answer. It uses phone use, steps, charging and hellos, never location. It also gives your family a private room for knocks, short typed messages and voice notes. Messages and voice notes in the family room are kept for 7 days, then deleted.

**Hyodo is not an emergency service or a medical device.**
- It doesn't call emergency services.
- It doesn't detect falls or health problems.
- It can miss or delay alerts. That can happen if the phone is off, out of battery or offline, if notifications are turned off, if she is out and hasn't told Hyodo, or if the phone hasn't been used, or because of carrier, Apple, Google or server problems.

If you think someone is in danger, call them or call your local emergency number. Don't wait for Hyodo.

## Consent

- The person whose phone is watched must know about it and agree.
- Use Hyodo only with someone who chose to share their status with you.
- Don't install it on another person's phone without their permission.
- Either person can stop at any time with **Settings → Delete my data**.

## Your responsibilities

- Keep the app installed and notifications on, so Hyodo can ask her first and alert the family. Allowing steps (Motion & Fitness or Physical activity) is optional but makes the watch more reliable.
- Share your family code only with people you trust. Everyone with the code can see the family room.
- Don't misuse the service: no spamming knocks, messages or voice notes, nothing unlawful or abusive, no trying to access other families, no interfering with the servers.

## The service

- Hyodo 1.0 is free.
- We may change, pause or end features. If paid features come later, they'll be clearly marked, and we won't charge you without your agreement.
- We may suspend access that breaks these terms.

## Your data

How we handle data is described in the [Privacy Policy](/homewatch/privacy), including the 14-day night summaries and the deletion of stored home locations on ${LOCATION_DELETED_ON}. You can delete your data at any time in the app.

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

_Last updated: ${LAST_UPDATED}_ · [한국어](/homewatch/support?lang=ko) · [Privacy Policy](/homewatch/privacy) · [Terms](/homewatch/terms)

**Contact:** **yoobin@linkedspaces.com**. Write to us about anything below, or to ask for your data to be deleted. We reply within a few business days.

## How it works

**How does it work?** The person who lives alone installs Hyodo. A family member installs it too and enters the 6-character family code. Her phone does the rest. Hyodo notices when it is used, when she walks, and when it is plugged in or unplugged, and her family sees how her day is going: up, active, quiet, out or asleep.

**What if her phone goes quiet?** Hyodo **asks her first.** Her phone shows "Are you OK?" with "I'm OK" and "Ask someone to call me". If she doesn't answer within the wait time your family chose (30 minutes unless you change it), her family gets an alert. Using her phone or walking also counts as an answer.

**What is "I'm going out"?** A button on her main screen. She picks a rough return time (1, 2 or 4 hours, or "Not sure"), and no alerts are sent while she is out. Her family sees "Out". She taps "I'm back" to end it sooner.

**What are sleeping hours?** Hyodo learns when her phone is usually still at night, from the last 14 nights, so a quiet night isn't a worry. Her family can change the hours in Settings → Mom's day, or switch back to the learned hours. The "Mom is up" notification is optional and can be turned off.

**Does it track my location?** No. Hyodo doesn't use location at all, and it never shows a place or a position. Your family never sees "home" or "away" either. Stored home locations were deleted on ${LOCATION_DELETED_ON}.

**What does Hyodo use instead?** Phone use (when the phone was last unlocked or opened), steps (from Motion & Fitness on iPhone or Physical activity on Android), charging, and hellos in the family room. We also keep a short summary of each night for the last 14 nights. The [Privacy Policy](/homewatch/privacy) has the details.

**What's the family room?** A private room shared by everyone who joined with your family code. You can send typed messages (up to 80 letters) and short voice notes. They stay in the room for 7 days, then are deleted automatically. No one outside your family can see them.

**What's a knock?** One tap that says "thinking of you." The other person sees it and can knock back. 💜 A knock can carry a few words.

**Profile photo.** Optional. You can add, change or remove it in Settings. It is shown only to your family and kept until you remove it or delete your data.

## Troubleshooting

**I'm not getting alerts.** On the family member's phone, check Settings → Notifications → Hyodo. On her phone, notifications must be on too, so Hyodo can ask her first.

**Steps are off.** Hyodo asks to use the phone's motion sensor (Motion & Fitness on iPhone, Physical activity on Android) to count steps. It is optional. If it is off, Hyodo still works from phone use, charging and hellos. You can turn it on in your phone's Settings.

**It says "phone not reporting".** Her phone may be off, out of battery, or offline. Hyodo tells you this so silence never looks like "all fine".

## Deleting your data

**How do I delete my data?** Open Hyodo, then **Settings → Delete my data**. This removes your account, your family link, your family room messages and voice notes, your profile photo, your night summaries and your app usage history from our server, and your data from your phone. It can't be undone.

If you can't open the app, email **yoobin@linkedspaces.com** from the address you use and tell us your family code. We will delete the data and confirm by email.
`;
