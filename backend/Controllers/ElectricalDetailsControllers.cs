using Microsoft.AspNetCore.Mvc;
using backend.Data;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ElectricalDetailsController : ControllerBase
{
    private readonly AppDbContext _db;

    public ElectricalDetailsController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public IEnumerable<ElectricalDetail> GetAll() => _db.ElectricalDetails.ToList();

    [HttpGet("{id}")]
    public ActionResult<ElectricalDetail> Get(int id)
    {
        var electricalDetail = _db.ElectricalDetails.Find(id);
        return electricalDetail == null ? NotFound() : electricalDetail;
    }

    [HttpPost]
    public ActionResult Create(ElectricalDetail electricalDetail)
    {
        _db.ElectricalDetails.Add(electricalDetail);
        _db.SaveChanges();
        return Ok();
    }

    [HttpPut("{id}")]
    public IActionResult Update(int id, ElectricalDetail electricalDetail)
    {
        var existing = _db.ElectricalDetails.Find(id);
        if (existing == null) return NotFound();
        
        existing.Name = electricalDetail.Name;
        existing.Price = electricalDetail.Price;
        existing.CarId = electricalDetail.CarId;
        _db.SaveChanges();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var electricalDetail = _db.ElectricalDetails.Find(id);
        if (electricalDetail == null) return NotFound();
        
        _db.ElectricalDetails.Remove(electricalDetail);
        _db.SaveChanges();
        return NoContent();
    }
}