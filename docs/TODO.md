# Remaining work

## 1. Backend (largest job)

- [ ] FastAPI project with MongoDB and JWT, matching the calls in `src/services/endpoints`
- [ ] Enforce same gender, admin verification and hidden personal details on the server
- [ ] Private document storage that only administrators can open
- [ ] Real SOS delivery: push notifications and SMS, with delivery status
- [ ] Chat (WebSockets), rooms, requests, bills, chores, agreements
- [ ] Matching: weighted score first, then compare XGBoost using survey data

## 2. Admin panel

`admin/index.html` is a prototype. It accepts any email and password and is not
connected to the app.

- [ ] Real admin login
- [ ] Review uploaded documents, approve or reject with a reason
- [ ] Listing moderation, reports and user suspension
- [ ] Apply the new design

## 3. App screens to align with the design

The new theme applies to all screens, but these still differ from the approved PDF:

- [ ] Profile setup: department, exam period, budget, smoking, diet and religious routine
- [ ] Mini-tests: three situations and a results graph from the answers
- [ ] Match score: include conflict style and budget, calculated from real profiles
- [ ] Match filters: confirm every filter changes the results
- [ ] Room filters: confirm every filter changes the results
- [ ] Requests: accept and decline, then reveal personal details
- [ ] Mask names in chats, requests and combined search before connection
- [ ] Report and block: reason form and unblock list
- [ ] Agreement, bills, chores, rematch and swap: compare layouts with the PDF
- [ ] Settings, owner screens and rejection reason: compare with the PDF

## 4. SOS

- [ ] Test on a real phone: location permission, no network, SMS and calls
- [ ] Keep sharing live location while an alert is active
- [ ] Add a network timeout message and an offline retry

## 5. Release

- [ ] Test on Android devices
- [ ] Add a real, restricted Google Maps key outside the repository (`app.json` has a placeholder)
- [ ] Remove unused Android permissions such as audio recording
- [ ] Add automated tests
- [ ] Urdu translations
- [ ] Remove the `app/dev` screens and demo buttons
- [ ] Use your own Expo project ID in `app.json` before building with EAS
