// Tu Impresión en 3D — interacciones comunes
(function () {
    // Menú móvil
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('main-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var open = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) {
                nav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.focus();
            }
        });
    }

    // Galería de producto
    document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
        var slides = gallery.querySelectorAll('.gallery-main img');
        var thumbs = gallery.querySelectorAll('.gallery-thumbs button');
        if (slides.length < 2) return;
        var current = 0;

        function show(i) {
            current = (i + slides.length) % slides.length;
            slides.forEach(function (s, n) { s.classList.toggle('is-active', n === current); });
            thumbs.forEach(function (t, n) { t.setAttribute('aria-current', n === current ? 'true' : 'false'); });
        }

        gallery.querySelector('.gallery-btn.prev').addEventListener('click', function () { show(current - 1); });
        gallery.querySelector('.gallery-btn.next').addEventListener('click', function () { show(current + 1); });
        thumbs.forEach(function (t, n) { t.addEventListener('click', function () { show(n); }); });
    });

    // Selector de variante con enlace de compra (p. ej. tamaño de foto)
    document.querySelectorAll('[data-variant-select]').forEach(function (select) {
        var button = document.getElementById(select.getAttribute('data-variant-select'));
        if (!button) return;
        function update() {
            var opt = select.options[select.selectedIndex];
            button.href = opt.getAttribute('data-url');
            var price = document.querySelector('[data-variant-price]');
            if (price) price.textContent = opt.getAttribute('data-price');
        }
        select.addEventListener('change', update);
        update();
    });

    // Calculadora de precio de llaveros: precio por unidad del tramo alcanzado
    document.querySelectorAll('[data-price-calc]').forEach(function (box) {
        var tiers = JSON.parse(box.getAttribute('data-price-calc')); // [[unidades, total], ...] de menor a mayor
        var input = box.querySelector('[data-qty]');
        var out = box.querySelector('[data-result]');
        var btn = box.querySelector('[data-calc-wa]');
        var tip = box.querySelector('[data-tip]');
        var eur = function (n) { return n.toLocaleString('es-ES', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }) + ' €'; };
        function update() {
            var q = Math.floor(Number(input.value));
            var msg = 'Hola, quiero llaveros personalizados. Diseño (logo, nombre o idea): … ';
            tip.textContent = '';
            if (!(q > 0)) { out.textContent = ''; return; }
            if (q < tiers[0][0]) {
                out.textContent = 'Precio a medida';
                tip.textContent = 'Para menos de ' + tiers[0][0] + ' llaveros te damos precio por WhatsApp.';
                msg += 'Unidades: ' + q;
            } else {
                var unit = 0;
                tiers.forEach(function (t) { if (q >= t[0]) unit = t[1] / t[0]; });
                var total = Math.round(q * unit * 100) / 100;
                // Si el tramo siguiente cuesta menos en total, lo sugerimos (499 uds no puede costar más que 500)
                var better = tiers.filter(function (t) { return t[0] > q && t[1] <= total; })[0];
                out.textContent = eur(total);
                tip.textContent = eur(unit) + ' por llavero' +
                    (better ? '. Te sale mejor pedir ' + better[0] + ': ' + eur(better[1]) + ' en total' : '') +
                    (q > tiers[tiers.length - 1][0] ? '. Para más de ' + tiers[tiers.length - 1][0] + ' te damos precio cerrado, puede salir más barato' : '');
                msg += 'Unidades: ' + q + ' (calculadora: ' + eur(total) + ')';
            }
            btn.href = 'https://wa.me/' + box.getAttribute('data-wa') + '?text=' + encodeURIComponent(msg + '. Para qué fecha: …');
        }
        input.addEventListener('input', update);
        update();
    });

    // Año actual en el pie
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
