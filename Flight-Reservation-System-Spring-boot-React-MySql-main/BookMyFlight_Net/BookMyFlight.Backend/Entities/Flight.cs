using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BookMyFlight.Backend.Entities
{
    [Table("flight")]
    public class Flight
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int FlightNumber { get; set; }

        public string Source { get; set; }

        public string Destination { get; set; }

        [Column("travel_date")]
        public DateOnly TravelDate { get; set; }

        [Column("arrival_time")]
        public TimeOnly ArrivalTime { get; set; }

        [Column("departure_time")]
        public TimeOnly DepartureTime { get; set; }

        public double Price { get; set; }

        public int AvailableSeats { get; set; }
    }
}
