using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace BookMyFlight.Backend.Entities
{
    [Table("passenger")]
    public class Passenger
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Pid { get; set; }

        [Column("pass_name")]
        [JsonPropertyName("pname")]
        public string Pname { get; set; }

        [Column("Gender")]
        [JsonPropertyName("gender")]
        public string Gender { get; set; }

        [Column("Age")]
        [JsonPropertyName("age")]
        public int Age { get; set; }



        [Column("booking_id")]
        public int? BookingId { get; set; }

        [ForeignKey("BookingId")]
        [JsonIgnore]
        public Booking? Booking { get; set; }

    }
}
