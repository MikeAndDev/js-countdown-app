"use strict";

const getElement = selector => document.querySelector(selector);

let timer = null;    // stores the interval timer

document.addEventListener("DOMContentLoaded", () => {

    getElement("#countdown").addEventListener("click", () => {

        // Cancel previous countdown
        if (timer !== null) {
            clearInterval(timer);
        }

        const eventName = getElement("#event").value.trim();
        const eventDateString = getElement("#date").value.trim();
        const messageLbl = getElement("#message");

        // Validate input
        if (eventName === "" || eventDateString === "") {
            messageLbl.textContent = "Please enter both a name and a date.";
            return;
        }

        // Convert to Date object
        const eventDate = new Date(eventDateString);

        if (eventDate.toString() === "Invalid Date") {
            messageLbl.textContent = "Please enter a valid date.";
            return;
        }

        // Function that updates the countdown every second
        const updateCountdown = () => {
            const now = new Date();

            let seconds = Math.floor((eventDate.getTime() - now.getTime()) / 1000);

            const displayDate = eventDate.toDateString();

            if (seconds < 0) {
                clearInterval(timer);

                const daysAgo = Math.ceil(
                    Math.abs(eventDate.getTime() - now.getTime()) /
                    (24 * 60 * 60 * 1000)
                );

                messageLbl.textContent =
                    `${eventName} happened ${daysAgo} day(s) ago. (${displayDate})`;
                return;
            }

            if (seconds === 0) {
                clearInterval(timer);
                messageLbl.textContent =
                    `Hooray! Today is ${eventName}! (${displayDate})`;
                return;
            }

            // Calculate days, hours, minutes, seconds
            const days = Math.floor(seconds / 86400);
            seconds %= 86400;

            const hours = Math.floor(seconds / 3600);
            seconds %= 3600;

            const minutes = Math.floor(seconds / 60);
            seconds %= 60;

            messageLbl.textContent =
                `${days} day(s), ${hours} hour(s), ${minutes} minute(s), ${seconds} second(s) until ${eventName}! (${displayDate})`;
        };

        // Display immediately
        updateCountdown();

        // Update every second
        timer = setInterval(updateCountdown, 1000);
    });

    // Set focus on first text box
    getElement("#event").focus();
});