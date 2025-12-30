using Microsoft.AspNetCore.Mvc;
using backend.Data;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EngineDetailsController : ControllerBase
{
    private readonly AppDbContext _db;

    public EngineDetailsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public IEnumerable<EngineDetail> GetAll() => _db.EngineDetails.ToList();

    [HttpGet("{id}")]
    public ActionResult<EngineDetail> Get(int id)
    {
        var engineDetail = _db.EngineDetails.Find(id);
        return engineDetail == null ? NotFound() : engineDetail;
    }

    [HttpPost]
    public ActionResult Create(EngineDetail engineDetail)
    {
        _db.EngineDetails.Add(engineDetail);
        _db.SaveChanges();
        return Ok();
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, EngineDetail engineDetail)
    {
        var existing = _db.EngineDetails.Find(id);
        if (existing == null) return NotFound();
        
        existing.Name = engineDetail.Name;
        existing.Price = engineDetail.Price;
        existing.CarId = engineDetail.CarId;
        _db.SaveChanges();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var engineDetail = _db.EngineDetails.Find(id);
        if (engineDetail == null) return NotFound();
        
        _db.EngineDetails.Remove(engineDetail);
        _db.SaveChanges();
        return NoContent();
    }
}


