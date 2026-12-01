(function () {
    var bar = document.getElementById('bar');
    addEventListener('scroll', function () { var h = document.documentElement.scrollHeight - innerHeight; bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%' }, { passive: true });
    var els = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target) } }) }, { threshold: .08 }); els.forEach(function (el) { io.observe(el) }) } else { els.forEach(function (el) { el.classList.add('on') }) }
    document.getElementById('th').onclick = function () { var r = document.documentElement, d = r.getAttribute('data-theme') ? r.getAttribute('data-theme') === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches; r.setAttribute('data-theme', d ? 'light' : 'dark') };
    document.addEventListener('click', function (e) {
        var btn = e.target.closest('.doc-btn');
        if (!btn) return;
        var li = btn.closest('.doc'), box = li.querySelector('.doc-view');
        if (!box.hidden) { box.hidden = true; return; }
        if (!box.firstChild) {
            var url = new URL(li.dataset.src, location.href).href;
            var f = document.createElement('iframe');
            f.src = 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(url);
            f.title = 'Vista del documento';
            f.loading = 'lazy';
            box.appendChild(f);
            var a = document.createElement('a');
            a.href = li.dataset.src; a.download = ''; a.textContent = '⬇️ Descargar archivo'; a.className = 'doc-dl';
            box.appendChild(a);
        }
        box.hidden = false;
    });
})();
