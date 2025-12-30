using Microsoft.AspNetCore.Mvc;
using backend.Data;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BodyDetailsController : ControllerBase
{
    private readonly AppDbContext _db;

    public BodyDetailsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public IEnumerable<BodyDetail> GetAll() => _db.BodyDetails.ToList();

    [HttpGet("{id}")]
    public ActionResult<BodyDetail> Get(int id)
    {
        var bodyDetail = _db.BodyDetails.Find(id);
        return bodyDetail == null ? NotFound() : bodyDetail;
    }

    [HttpPost]
    public ActionResult Create(BodyDetail bodyDetail)
    {
        _db.BodyDetails.Add(bodyDetail);
        _db.SaveChanges();
        return Ok();
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, BodyDetail bodyDetail)
    {
        var existing = _db.BodyDetails.Find(id);
        if (existing == null) return NotFound();
        
        existing.Name = bodyDetail.Name;
        existing.Price = bodyDetail.Price;
        existing.CarId = bodyDetail.CarId;
        _db.SaveChanges();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var bodyDetail = _db.BodyDetails.Find(id);
        if (bodyDetail == null) return NotFound();
        
        _db.BodyDetails.Remove(bodyDetail);
        _db.SaveChanges();
        return NoContent();
    }
}