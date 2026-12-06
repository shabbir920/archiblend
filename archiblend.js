document.getElementById('download-btn')?.addEventListener('click', () => {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = 'Ready! Drag Home_Builder_5.2.4_Curved_Walls_Annotated_v3.zip into Blender to install.';
  }
});
