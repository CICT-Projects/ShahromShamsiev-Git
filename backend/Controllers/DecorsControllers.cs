using Microsoft.AspNetCore.Mvc;
using backend.Models;
using backend.Data;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DecorsController : ControllerBase
{
    private readonly AppDbContext _db;

    public DecorsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public IEnumerable<Decor> GetAll() => _db.Decors.ToList();

    [HttpGet("{id}")]
    public ActionResult<Decor> Get(int id)
    {
        var decor = _db.Decors.Find(id);
        return decor == null ? NotFound() : decor;
    }

    [HttpPost]
    public ActionResult Create(Decor decor)
    {
        _db.Decors.Add(decor);
        _db.SaveChanges();
        return Ok();
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, Decor decor)
    {
        var existing = _db.Decors.Find(id);
        if (existing == null) return NotFound();
        
        existing.Name = decor.Name;
        existing.Price = decor.Price;
        _db.SaveChanges();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var decor = _db.Decors.Find(id);
        if (decor == null) return NotFound();
        
        _db.Decors.Remove(decor);
        _db.SaveChanges();
        return NoContent();
    }
}