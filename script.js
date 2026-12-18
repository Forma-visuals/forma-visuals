// Portfolio data mirrors the project folders in assets: one folder per project.
const projects = [
  { folder: 'Coastal Retreat', title: 'Coastal Retreat', type: 'Resorts & residential', group: 'resort', task: 'A complete resort study exploring architecture, landscape and changing light.', media: [['likeSPA_cam003_post3.jpg', 'Day'], ['likeSPA_cam004_post.jpg', 'Day'], ['likeSPA_cam005_post.jpg', 'Dusk'], ['likeSPA_cam007_post.jpg', 'Aerial'], ['likeSPA_cam008_post.jpg', 'Landscape'], ['likeSPA_cam009_post.jpg', 'Dusk'], ['likeSPA_cam010_post.jpg', 'Landscape'], ['likeSPA_cam012_post.jpg', 'Day'], ['likeSPA_cam013_post.jpg', 'Aerial']] },
  { folder: 'Forest Residence', title: 'Forest Residence', type: 'Villas & landscape', group: 'villa', task: 'A private home presented through a series of exterior and landscape views.', cover: 'cover.jpg', media: [['hb_v1_cam3_post.jpg', 'Day'], ['hb_v3_cam1_post.jpg', 'Dusk'], ['hb_v3_cam2_post.jpg', 'Landscape'], ['hb_v3_cam5_post.jpg', 'Dusk'], ['hb_v3_cam7_post.jpg', 'Landscape']] },
  { folder: 'Forest Villa', title: 'Forest Villa', type: 'Villas & landscape', group: 'villa', task: 'A contemporary villa set among mature trees, presented through a series of exterior views.', cover: 'cover.jpg', media: [['ud_cam13_post.jpg', 'Aerial'], ['ud_cam5_post.jpg', 'Day'], ['ud_cam6_post.jpg', 'Dusk'], ['ud_cam7_post.jpg', 'Landscape'], ['ud_cam8_post.jpg', 'Day'], ['ud_cam9_post.jpg', 'Landscape']] },
  { folder: 'Garden Residences', title: 'Garden Residences', type: 'Villas & landscape', group: 'villa', task: 'A collection of residential views with landscape imagery and a camera motion study.', media: [['bc8c9931-5b4d-41fb-9dfe-af1c601ae37c.mp4', 'Motion'], ['is_f_cam9_post2.jpg', 'Aerial'], ['ivashkovo_h8_cam7_post.jpg', 'Landscape'], ['ivashkovo_h8_cam9_post.jpg', 'Day'], ['ivashkovo_h9_cam1_post.jpg', 'Day'], ['ivashkovo_h9_cam12_post.jpg', 'Dusk'], ['ivashkovo_h9_cam14_post.jpg', 'Landscape'], ['ivashkovo_h9_cam15_post.jpg', 'Day'], ['Ivskv_cam4_post.jpg', 'Aerial']] },
  { folder: 'Hillside Community', title: 'Hillside Community', type: 'Masterplans', group: 'master', task: 'A masterplan series showing the wider site, development and landscape connections.', media: [['cam13_post.jpg', 'Aerial'], ['is_f_cam1_post2.jpg', 'Aerial'], ['is_f_cam10_post2.jpg', 'Landscape'], ['is_f_cam2_post2.jpg', 'Day'], ['is_f_cam3_post2.jpg', 'Dusk'], ['is_f_cam8_post2.jpg', 'Landscape']] },
  { folder: 'Lakeside Villa', title: 'Lakeside Villa', type: 'Villas & landscape', group: 'villa', task: 'Architectural evening visualization of a private waterfront residence.', cover: 'cover.jpg', media: [['SC_Cam_010_post.jpg', 'Dusk'], ['SC_Cam_011v2_post.jpg', 'Day'], ['SC_Cam_012v2_post.jpg', 'Landscape'], ['SC_Cam_013_post.jpg', 'Dusk'], ['SC_Cam_014_post.jpg', 'Landscape'], ['Scene2_cam2_post.jpg', 'Landscape']] },
  { folder: 'Riverside Quarter', title: 'Riverside Quarter', type: 'Resorts & residential', group: 'resort', task: 'An evening residential quarter explored through architecture, public realm and landscape.', media: [['photo_2026-12-18_19-05-24 (2).jpg', 'Dusk'], ['photo_2026-12-18_19-05-24.jpg', 'Day'], ['photo_2026-12-18_19-05-25.jpg', 'Landscape'], ['RV_cam3_post_v3.jpg', 'Aerial']] },
  { folder: 'Seaside Villa', title: 'Seaside Villa', type: 'Villas & landscape', group: 'villa', task: 'A coastal home shown through a series of exterior and garden views.', media: [['Dubaisk_cam1_post.jpg', 'Day'], ['Dubaisk_cam2_post.jpg', 'Dusk'], ['Dubaisk_cam6_post.jpg', 'Landscape'], ['Dubaisk_cam7_post.jpg', 'Day'], ['Dubaisk_cam8_post.jpg', 'Aerial'], ['Dubaisk_cam9_post.jpg', 'Dusk']] },
  { folder: 'Sporting resort', title: 'Sporting Resort', type: 'Resorts & residential', group: 'resort', task: 'A resort destination presented at multiple scales, from aerial context to landscape detail.', media: [['Db_1_cam10_post.jpg', 'Day'], ['Db_1_cam11_post.jpg', 'Dusk'], ['Db_1_cam18_post.jpg', 'Aerial'], ['Db_1_cam20_post.jpg', 'Landscape'], ['Db_1_cam22_post (1).jpg', 'Dusk'], ['Db_1_cam22_post.jpg', 'Day'], ['Db_1_cam3_post.jpg', 'Aerial'], ['Db_1_cam5_post.jpg', 'Landscape'], ['Db_1_cam8_post.jpg', 'Day']] },
  { folder: 'Woodland Settlement', title: 'Woodland Settlement', type: 'Masterplans', group: 'master', task: 'A broad view of a residential community and the landscape framework connecting it.', media: [['NR_DomA_008_post.jpg', 'Day'], ['NR_DomC_003_post.jpg', 'Landscape'], ['NR_DomC_009_post.jpg', 'Dusk'], ['Ptichka_002_post.jpg', 'Aerial'], ['Ptichka_004_post.jpg', 'Aerial'], ['Ptichka_005_post.jpg', 'Landscape'], ['village_008_post.jpg', 'Day'], ['village_011_post.jpg', 'Dusk'], ['village_014_post.jpg', 'Landscape']] }
];

const grid = document.querySelector('#project-grid');
const imagePath = (folder, name) => `assets/${encodeURIComponent(folder)}/${encodeURIComponent(name)}`;
const isVideo = name => /\.(mp4|webm|mov|m4v)$/i.test(name);
document.querySelector('.hero-image img').src = imagePath('Coastal Retreat', 'likeSPA_cam003_post3.jpg');
const countLabel = project => {
  const photos = project.media.filter(([name]) => !isVideo(name)).length + (project.cover ? 1 : 0);
  const videos = project.media.filter(([name]) => isVideo(name)).length;
  return videos ? `${String(photos).padStart(2, '0')} views + Video` : `${String(photos).padStart(2, '0')} views`;
};
function renderProjects(filter = 'all') {
  grid.innerHTML = '';
  projects.filter(project => filter === 'all' || project.group === filter).forEach(project => {
    const card = document.createElement('article'); card.className = 'project';
    const cover = project.cover ? [project.cover] : project.media.find(([name]) => name.toLowerCase().startsWith('cover.')) || project.media.find(([name]) => !isVideo(name));
    const [coverName] = cover;
    card.innerHTML = `<div class="project-image"><img loading="lazy" src="${imagePath(project.folder, coverName)}" alt="${project.title}: ${project.type.toLowerCase()} visualization"></div><div class="project-caption"><div><h3>${project.title}</h3><p>${project.type} · ${project.task}</p></div><span>${countLabel(project)}</span></div>`;
    card.addEventListener('click', () => openProject(project)); grid.append(card);
  });
}
renderProjects();
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active'); button.classList.add('active'); renderProjects(button.dataset.filter);
}));

const dialog = document.querySelector('#lightbox');
const mainImage = document.querySelector('#lightbox-img');
let currentProject; let currentIndex = 0;
function showMedia(index) {
  if (!currentProject) return;
  currentIndex = (index + currentProject.gallery.length) % currentProject.gallery.length;
  const item = currentProject.gallery[currentIndex];
  const videoEl = dialog.querySelector('video');
  if (videoEl) { videoEl.pause(); videoEl.hidden = true; videoEl.removeAttribute('src'); videoEl.innerHTML = ''; }
  mainImage.hidden = item.video;
  if (item.video) {
    let player = videoEl;
    if (!player) { player = document.createElement('video'); player.controls = true; player.muted = true; player.loop = true; player.playsInline = true; player.preload = 'metadata'; player.className = 'lightbox-video'; mainImage.after(player); }
    player.hidden = false;
    const source = document.createElement('source'); source.src = imagePath(currentProject.folder, item.file); source.type = item.mime; player.append(source); player.load();
  } else {
    mainImage.src = imagePath(currentProject.folder, item.file);
    mainImage.alt = `${currentProject.title}, ${item.label} view`;
  }
  document.querySelector('#lightbox-caption').textContent = item.label;
  document.querySelector('#lightbox-position').textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(currentProject.gallery.length).padStart(2, '0')}`;
  document.querySelectorAll('.lightbox-series button').forEach((button, i) => button.classList.toggle('active', i === currentIndex));
}
function openProject(project) {
  currentProject = { ...project, gallery: project.media.filter(([name]) => !name.toLowerCase().startsWith('cover.')).map(([file, label]) => ({ file, label, video: isVideo(file), mime: file.toLowerCase().endsWith('.webm') ? 'video/webm' : 'video/mp4' })) };
  currentIndex = 0;
  document.querySelector('#lightbox-title').textContent = project.title;
  document.querySelector('#lightbox-type').textContent = project.type;
  document.querySelector('#lightbox-task').textContent = project.task;
  const series = document.querySelector('#lightbox-series'); series.innerHTML = '';
  currentProject.gallery.forEach((item, index) => {
    const button = document.createElement('button'); button.className = 'media-thumb'; button.setAttribute('aria-label', `${item.label}, item ${index + 1}`);
    if (item.video) { button.textContent = item.label; button.classList.add('video-thumb'); }
    else button.innerHTML = `<img src="${imagePath(project.folder, item.file)}" alt="${project.title}, ${item.label} view">`;
    button.addEventListener('click', () => showMedia(index)); series.append(button);
  });
  dialog.showModal(); showMedia(0);
}
document.querySelector('.close').onclick = () => dialog.close();
document.querySelector('.media-prev').onclick = () => showMedia(currentIndex - 1);
document.querySelector('.media-next').onclick = () => showMedia(currentIndex + 1);
dialog.addEventListener('close', () => { const player = dialog.querySelector('video'); if (player) player.pause(); });
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.addEventListener('keydown', event => {
  if (!dialog.open) return;
  if (event.key === 'ArrowRight') { event.preventDefault(); showMedia(currentIndex + 1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); showMedia(currentIndex - 1); }
});
document.querySelector('.menu').onclick = () => document.querySelector('.header').classList.toggle('menu-open');
document.querySelectorAll('nav a').forEach(link => link.onclick = () => document.querySelector('.header').classList.remove('menu-open'));
document.querySelector('#brief').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const msg = document.querySelector('.form-message');
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      msg.textContent = 'Thank you. Your inquiry has been received.';
      form.reset();
    } else {
      msg.textContent = 'Could not send inquiry. Please email us directly.';
    }
  } catch (e) {
    msg.textContent = 'Network error. Please email us directly.';
  }
});
