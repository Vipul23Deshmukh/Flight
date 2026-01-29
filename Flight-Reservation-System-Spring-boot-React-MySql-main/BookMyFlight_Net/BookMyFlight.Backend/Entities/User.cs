using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BookMyFlight.Backend.Entities
{
    [Table("user")]
    public class User
    {
        [Key]
        [Column("user_id")]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int UserId { get; set; }

        public string Username { get; set; }

        [Column("user_fullname")]
        public string Fname { get; set; }

        public string Email { get; set; }

        public string Phone { get; set; }

        public int Isadmin { get; set; }

        public string Password { get; set; }
    }
}
