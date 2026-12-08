const appointmentEvents = require("../events/appointmentEvents");

appointmentEvents.on("appointment-booked", (appointment) => {
    console.log(
        `[Notification] Appointment ${appointment.appointmentNo} booked successfully`
    );

    setTimeout(() => {
        console.log(
            `[Reminder] Appointment ${appointment.appointmentNo} reminder processed`
        );
    }, 3000);
});

appointmentEvents.on("appointment-cancelled", (appointment) => {
    console.log(
        `[Notification] Appointment ${appointment.appointmentNo} cancelled`
    );
});