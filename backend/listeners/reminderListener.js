
const appointmentEvents = require("../events/appointmentEvents");

appointmentEvents.on("appointment-booked", async (data) => {
    try {
        const timestamp = () => new Date().toISOString();

        console.log(`[REMINDER] start [${timestamp()}] ${data.appointmentNo}`);

        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log(
            `[REMINDER] done [${timestamp()}] Appointment ${data.appointmentNo}, Doctor ${data.doctorName}, Date ${data.date}, Slot ${data.timeSlot}`
        );
    } catch (error) {
        console.error("[REMINDER] error", error.message);
    }
});
