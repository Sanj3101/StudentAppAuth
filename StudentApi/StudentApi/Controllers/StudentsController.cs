using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentApi.Data;
using StudentApi.Models;

namespace StudentApi.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly StudentsDbContext _ctx;

        public StudentsController(StudentsDbContext ctx)
        {
            _ctx = ctx;
        }

        [HttpGet]
        public async Task<IActionResult> Get() =>
            Ok(await _ctx.Students.ToListAsync());

        [HttpPost]
        public async Task<IActionResult> Post(Student student)
        {
            _ctx.Students.Add(student);
            await _ctx.SaveChangesAsync();
            return Ok(student);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, Student student)
        {
            student.Id = id;
            _ctx.Update(student);
            await _ctx.SaveChangesAsync();
            return Ok(student);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var s = await _ctx.Students.FindAsync(id);
            if (s == null) return NotFound();
            _ctx.Students.Remove(s);
            await _ctx.SaveChangesAsync();
            return Ok();
        }
    }
}
