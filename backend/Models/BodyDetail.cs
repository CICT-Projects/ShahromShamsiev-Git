using backend.Models;

public class BodyDetail
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int Price { get; set; }

    public int CarId { get; set; }
}