using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
    
    public DbSet<Car> Cars { get; set; }
    public DbSet<EngineDetail> EngineDetails { get; set; }
    public DbSet<BodyDetail> BodyDetails { get; set; }
    public DbSet<ElectricalDetail> ElectricalDetails { get; set; }
    public DbSet<Decor> Decors { get; set; }
}