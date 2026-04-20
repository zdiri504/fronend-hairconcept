import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"];

const Booking = () => {
  const [selectedDate, setSelectedDate] = useState<number | null>(15);
  const [selectedTime, setSelectedTime] = useState<string | null>("2:00 PM");

  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay();
  const monthName = today.toLocaleString("default", { month: "long", year: "numeric" });

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  return (
    <section id="booking" className="section-padding bg-secondary/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">Schedule Your Visit</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Book an Appointment</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <h3 className="font-serif font-bold text-foreground text-lg">{monthName}</h3>
              <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-muted-foreground mb-2">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                <span key={d} className="py-1">{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {blanks.map((b) => <span key={`b-${b}`} />)}
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDate(day)}
                  className={`py-2 text-sm rounded-lg transition-colors ${
                    selectedDate === day
                      ? "bg-primary text-primary-foreground font-bold"
                      : day < today.getDate()
                      ? "text-muted-foreground/40 cursor-not-allowed"
                      : "text-foreground hover:bg-secondary"
                  }`}
                  disabled={day < today.getDate()}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 border border-border shadow-sm flex flex-col">
            <h3 className="font-serif font-bold text-foreground text-lg mb-4">Available Times</h3>
            <div className="grid grid-cols-3 gap-2 flex-1">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-2.5 px-2 text-sm rounded-lg font-medium transition-colors ${
                    selectedTime === time
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-primary/10"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
            <button className="mt-6 w-full py-3.5 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Reserve Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
