// Scroll reveal
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); }
  });
}, {threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Booking (front-end demo)
const form = document.getElementById('bookingForm');
const toast = document.getElementById('toast');

form.addEventListener('submit', async (e)=>{
  e.preventDefault();

  const data = {
    name: form.name.value.trim(),
    phone: form.phone.value.trim(),
    service: form.service.value,
    date: form.date.value,
    time: form.time.value,
    note: form.note.value.trim()
  };

  if(!data.name || !data.phone || !data.service || !data.date || !data.time){
    showToast('⚠ Please fill all required fields.');
    return;
  }

  try{
    // Demo only (no backend yet)
    showToast('✅ Booking sent for approval. We’ll confirm shortly.');
    form.reset();
  }catch(err){
    showToast('❌ Could not submit. Please try again.');
  }
});

function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'), 2600);
}