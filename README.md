# BelajarBeliRumah (BBR) — Appointment Booking System

A lightweight, serverless appointment booking and slot-management system built with an HTML/JS frontend hosted on **Cloudflare Pages** and a **Google Sheets + Google Apps Script** backend.

---

## ✨ Features

* **Live Slot Blocking:** Prevents double-booking by reading existing reservations directly from Google Sheets and blocking taken time slots in real time.
* **Automated Status Updates:** Automatically manages and updates booking statuses within the spreadsheet as appointments are submitted or processed.
* **Summary Reporting:** Generates structured summary data and reporting views directly inside Google Sheets for quick tracking.
* **Zero-Cost Serverless Architecture:** Runs entirely on Cloudflare Pages and Google Workspace with no dedicated server, database hosting, or monthly maintenance fees.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Hosting:** Cloudflare Pages
* **Backend / API:** Google Apps Script (Web App endpoint)
* **Database:** Google Sheets

---

## 📁 Project Structure

```text
BelajarBeliRumah/
├── index.html          # Booking frontend UI and form logic
├── Code.gs             # Google Apps Script backend (API, slot-blocking, status updates)
└── README.md           # Project documentation
