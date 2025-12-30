using Microsoft.AspNetCore.Mvc;
using backend.Models;
using backend.Data;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CarsController : ControllerBase
{
    private readonly AppDbContext _db;

    public CarsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public IEnumerable<Car> GetAll() => _db.Cars.ToList();

    [HttpGet("{id}")]
    public ActionResult<Car> Get(int id)
    {
        var car = _db.Cars.Find(id);
        return car == null ? NotFound() : car;
    }

    [HttpPost]
    public ActionResult Create(Car car)
    {
        _db.Cars.Add(car);
        _db.SaveChanges();
        return Ok();
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, Car car)
    {
        var existing = _db.Cars.Find(id);
        if (existing == null) return NotFound();
        
        existing.Name = car.Name;
        existing.Price = car.Price;
        _db.SaveChanges();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var car = _db.Cars.Find(id);
        if (car == null) return NotFound();
        
        _db.Cars.Remove(car);
        _db.SaveChanges();
        return NoContent();
    }
}