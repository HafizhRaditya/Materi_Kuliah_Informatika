/* ============================================================
   proyek.js — php, composer, artisan, spark, dan npm untuk
   halaman Terminal.

   `php berkas.php` dan `php -S` menjalankan PHP sungguhan. Laravel,
   CodeIgniter, dan paket npm tidak diunduh: susunan berkas, isi
   berkas yang dibuat, dan keluaran perintahnya ditiru supaya urutan
   kerjanya bisa dilatih. Dimuat setelah js/perintah.js.
   ============================================================ */
(function () {
  'use strict';
  const P = Perintah, D = P.daftar, gagal = P.gagal, urai = P.urai, kiri = P.kiri;

  function warna(os, w, s) { return os.tty ? '\x1b[' + w + 'm' + s + '\x1b[0m' : s; }
  function info(os, s) { return '\n   ' + warna(os, '44;97', ' INFO ') + ' ' + s + '\n\n'; }
  function salah(os, s) { return gagal('\n   ' + warna(os, '41;97', ' ERROR ') + ' ' + s + '\n'); }
  function titik(kiriTeks, kananTeks, lebar) { return '  ' + kiriTeks + ' ' + '.'.repeat(Math.max(3, (lebar || 76) - kiriTeks.length - kananTeks.length - 4)) + ' ' + kananTeks; }
  async function ada(ctx, p) { return ctx.fs.exists(p); }
  async function tulis(ctx, p, isi) { const f = P.induk(p); if (!(await ada(ctx, f))) await ctx.fs.mkdir(f, { recursive: true }); await ctx.fs.writeFile(p, isi); }
  async function pasangBerkas(ctx, akar, isi) { for (const n of Object.keys(isi)) await tulis(ctx, akar + '/' + n, isi[n]); }
  function ular(s) { return s.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase(); }
  function jamak(s) { return /[^aeiou]y$/.test(s) ? s.slice(0, -1) + 'ies' : /(s|x|z|ch|sh)$/.test(s) ? s + 'es' : s + 's'; }
  function tunggal(s) { return /ies$/.test(s) ? s.slice(0, -3) + 'y' : /(sses|xes|ches|shes)$/.test(s) ? s.slice(0, -2) : /[^s]s$/.test(s) ? s.slice(0, -1) : s; }
  function stempel(tanda) { const d = new Date(Date.now() + (stempel.n = (stempel.n || 0) + 1) * 1000), k = tanda || '_'; return d.getFullYear() + k + P.dua(d.getMonth() + 1) + k + P.dua(d.getDate()) + (tanda || '_') + P.dua(d.getHours()) + P.dua(d.getMinutes()) + P.dua(d.getSeconds()); }
  function milidetik() { return (3 + Math.random() * 20).toFixed(2) + 'ms'; }

  /* ---------- php ---------- */
  D.php = async function (a, os, ctx) {
    const x = a[0];
    if (x === '-v' || x === '--version') return 'PHP 8.4.14 (cli) (built: Oct 23 2025) (NTS)\nCopyright (c) The PHP Group\nZend Engine v4.4.14, Copyright (c) Zend Technologies\n';
    if (x === '-m') return '[PHP Modules]\nCore\nctype\ndate\nfilter\nhash\njson\nmbstring\npcre\nPDO\npdo_sqlite\nsession\nSPL\nsqlite3\nstandard\ntokenizer\n';
    if (x === '-r') return P.jalankan('php', '<?php ' + (a[1] || ''), '', { berkas: await P.isiFolder(ctx), nama: '-r.php', folder: ctx.cwd }, ctx).then(function (r) { return r; });
    if (x === '-S') return serverPhp(a.slice(1), os, ctx);
    if (x === '-l') { const isi = await P.isiBerkas(ctx, a[1], 'Could not open input file: ' + a[1]); const r = await P.jalankan('php', '<?php try { eval("return; ?>" . base64_decode("' + btoa(unescape(encodeURIComponent(isi))) + '")); echo "ok"; } catch (ParseError $e) { echo $e->getMessage() . " in ' + a[1].replace(/["$\\]/g, '') + ' on line " . $e->getLine(); }', '', {}, ctx); return r.o.trim() === 'ok' ? 'No syntax errors detected in ' + a[1] + '\n' : { o: 'PHP Parse error:  ' + r.o + '\nErrors parsing ' + a[1] + '\n', e: r.e, k: 255 }; }
    if (x === 'artisan') { if (!(await ada(ctx, ctx.cwd + '/artisan'))) throw gagal('Could not open input file: artisan\n(kamu harus berada di folder proyek Laravel; cek dengan pwd dan ls)'); return artisan(a.slice(1), os, ctx); }
    if (x === 'spark') { if (!(await ada(ctx, ctx.cwd + '/spark'))) throw gagal('Could not open input file: spark\n(kamu harus berada di folder proyek CodeIgniter; cek dengan pwd dan ls)'); return spark(a.slice(1), os, ctx); }
    if (!x) { if (ctx.stdin) return P.jalankan('php', ctx.stdin, '', {}, ctx); throw gagal('Pakai: php berkas.php, php -r "echo 1 + 1;", atau php -S localhost:8000'); }
    return P.jalankanBerkas(os, ctx, 'php', a, 'Could not open input file: ' + x);
  };

  /** Server bawaan PHP: setiap permintaan benar-benar menjalankan berkasnya. */
  async function serverPhp(a, os, ctx) {
    const o = P.pilah(a, ['t']), m = /^(?:[\w.]+):(\d+)$/.exec(a[0] || '');
    if (!m) throw gagal('Invalid address: ' + (a[0] || '') + '\nContohnya: php -S localhost:8000');
    const akar = o.t ? urai(ctx.cwd, o.t) : ctx.cwd, perute = o._[1];
    if (perute) await P.isiBerkas(ctx, perute, 'Could not open input file: ' + perute);
    const mulai = ctx.cwd;
    const biasa = P.statis(os, ctx, akar, 'PHP/8.4');
    return P.peladen(os, ctx, m[1], 'php ' + ['-S'].concat(a).join(' '), 'PHP 8.4.14 Development Server (http://' + a[0] + ') started\n', async function (w, kini) {
      // Berkas dibaca lewat perintah yang sedang jalan; milik perintah lama sudah ditutup.
      const ctx = kini, dasar = Object.assign({}, kini, { cwd: mulai });
      let n = perute, jalur = w.jalur;
      const awalan = akar === dasar.cwd ? '' : akar.slice(dasar.cwd.length + 1) + '/';
      if (!n) {
        let p = urai(akar, '.' + decodeURIComponent(jalur));
        if (await ctx.fs.exists(p) && (await ctx.fs.stat(p)).isDirectory) { p += '/index.php'; if (!(await ctx.fs.exists(p))) return biasa(w, ctx); }
        if (!/\.php$/.test(p) || !(await ctx.fs.exists(p))) {
          if (await ctx.fs.exists(p)) return biasa(w, ctx);
          if (/\.\w+$/.test(jalur) || !(await ctx.fs.exists(akar + '/index.php'))) return { kode: 404, server: 'PHP/8.4', isi: '<!doctype html><title>404 Not Found</title><h1>Not Found</h1><p>The requested resource <code>' + jalur.replace(/</g, '&lt;') + '</code> was not found on this server.</p>' };
          p = akar + '/index.php';
        }
        n = awalan + p.slice(akar.length + 1);
      }
      const berkas = await P.isiFolder(dasar), kepala = { REMOTE_ADDR: '127.0.0.1', SERVER_PORT: m[1], DOCUMENT_ROOT: akar, SCRIPT_FILENAME: urai(dasar.cwd, n) };
      Object.keys(w.kepala).forEach(function (k) { const x = k.toUpperCase().replace(/-/g, '_'); kepala[(/^CONTENT_(TYPE|LENGTH)$/.test(x) ? '' : 'HTTP_') + x] = w.kepala[k]; });
      await Muat.modul('mesin');
      const formulir = /urlencoded/.test(w.kepala['Content-Type'] || '') ? w.badan : '';
      const r = await Mesin.jalan({
        bahasa: 'php', kode: Object.keys(berkas).filter(function (x) { return /\.php$/.test(x); }).map(function (x) { return berkas[x]; }).join('\n').replace(/Illuminate|\bRoute::|Schema::|extends (Model|Controller|Migration)\b/g, ''),
        dalam: true, berkas: berkas, nama: n, folder: dasar.cwd, cara: w.badan ? 'POST' : 'GET', isi: formulir || w.tanya, tanya: w.tanya,
        web: { cara: w.cara, jalur: jalur, host: w.host, kepala: kepala, badan: w.badan, akar: awalan.replace(/\/$/, '') }
      }, { status: function () {}, teks: function () {}, galat: function () {}, catatan: function () {} }).catch(function (e) { return { isi: e.message, status: 500, kepala: [] }; });
      if (r.berkas) await P.kembalikan(dasar, r.berkas);
      return { kode: r.status || 200, server: 'PHP/8.4', kepala: (r.kepala || []).filter(function (x) { return !/^X-Powered-By/i.test(x); }), isi: (r.isi || '') + (r.salah ? '\n' + r.salah : '') };
    });
  }

  /* ---------- composer ---------- */
  const PSR = '    "autoload": {\n        "psr-4": {\n            "App\\\\": "app/"\n        }\n    }';
  D.composer = async function (a, os, ctx) {
    const o = P.pilah(a, ['d']), apa = o._[0], fs = ctx.fs;
    if (o.version || o.V) return 'Composer version 2.8.12 2025-09-19 13:41:59\n';
    if (!apa) return 'Composer version 2.8.12\n\nUsage:\n  composer create-project laravel/laravel NAMA\n  composer create-project codeigniter4/appstarter NAMA\n  composer init | install | require PAKET | remove PAKET | show | dump-autoload\n';
    if (apa === 'create-project') {
      const paket = (o._[1] || '').split(':')[0], n = o._[2] || P.nama(paket), akar = urai(ctx.cwd, n);
      const isi = paket === 'laravel/laravel' ? laravelAwal(n) : paket === 'codeigniter4/appstarter' ? ciAwal(n) : null;
      if (!isi) throw gagal('Could not find package ' + paket + ' with stability stable.\nDi terminal ini tersedia: laravel/laravel dan codeigniter4/appstarter.');
      if (await ada(ctx, akar) && (await fs.readdir(akar)).length) throw gagal('Project directory "' + akar + '" is not empty.');
      const awal = 'Creating a "' + paket + '" project at "./' + n + '"\nInstalling ' + paket + ' (' + (isi.artisan ? 'v13.4.0' : 'v4.6.3') + ')\n  - Downloading ' + paket + '\n';
      await P.tidur(500);
      await pasangBerkas(ctx, akar, isi);
      await ctx.fs.chmod(akar + '/' + (isi.artisan ? 'artisan' : 'spark'), 0o755);
      return awal + 'Installing dependencies from lock file\nPackage operations: ' + (isi.artisan ? '111' : '35') + ' installs, 0 updates, 0 removals\nGenerating optimized autoload files\n' + (isi.artisan ? '> @php artisan key:generate --ansi\n' + info(os, 'Application key set successfully.') + '> @php artisan migrate --graceful --ansi\n' + (await artisan(['migrate'], os, Object.assign({}, ctx, { cwd: akar }))) : '') + 'Berikutnya: cd ' + n + '\n';
    }
    const f = ctx.cwd + '/composer.json';
    if (apa === 'init') { if (!(await ada(ctx, f))) await tulis(ctx, f, '{\n    "name": "mahasiswa/' + P.nama(ctx.cwd) + '",\n    "require": {},\n' + PSR + '\n}\n'); return 'composer.json dibuat.\n'; }
    if (apa === 'dump-autoload' || apa === 'dumpautoload') return 'Generating autoload files\nGenerated autoload files\n';
    if (!(await ada(ctx, f)) && apa !== 'require') throw gagal('Composer could not find a composer.json file in ' + ctx.cwd + '\nTo initialize a project, please create a composer.json file.');
    const j = (await ada(ctx, f)) ? JSON.parse(await fs.readFile(f)) : { require: {} };
    if (apa === 'install' || apa === 'update') { await tulis(ctx, ctx.cwd + '/vendor/autoload.php', '<?php\n// dibuat oleh Composer (tiruan)\n'); return (apa === 'install' ? 'Installing dependencies from lock file (including require-dev)' : 'Loading composer repositories with package information\nUpdating dependencies') + '\nVerifying lock file contents can be installed on current platform.\nNothing to install, update or remove\nGenerating optimized autoload files\n'; }
    if (apa === 'show') return Object.keys(j.require || {}).map(function (n) { return kiri(n, 28) + j.require[n] + '\n'; }).join('');
    if (apa === 'require' || apa === 'remove') {
      const k = o.dev ? 'require-dev' : 'require';
      if (!o._[1]) throw gagal('Tulis juga nama paketnya, misalnya: composer require guzzlehttp/guzzle');
      j[k] = j[k] || {};
      o._.slice(1).forEach(function (p) { const x = p.split(':'); if (apa === 'require') { if (!/^[\w.-]+\/[\w.-]+$/.test(x[0])) throw gagal('Could not find a matching version of package ' + p + '. Check the package spelling.'); j[k][x[0]] = x[1] || '^1.0'; } else delete j[k][x[0]]; });
      await tulis(ctx, f, JSON.stringify(j, null, 4) + '\n');
      return './composer.json has been updated\nRunning composer update ' + o._.slice(1).join(' ') + '\nLoading composer repositories with package information\nUpdating dependencies\nLock file operations: ' + (apa === 'require' ? '1 install, 0 updates, 0 removals' : '0 installs, 0 updates, 1 removal') + '\nGenerating optimized autoload files\n';
    }
    if (j.scripts && j.scripts[apa === 'run' ? o._[1] : apa]) return 'Skrip composer tidak dijalankan di terminal ini.\n';
    throw gagal('Command "' + apa + '" is not defined.');
  };

  /* ---------- Laravel ---------- */
  function migrasiTabel(tabel, kolom) {
    return "<?php\n\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration\n{\n    /**\n     * Run the migrations.\n     */\n    public function up(): void\n    {\n        Schema::create('" + tabel + "', function (Blueprint $table) {\n            $table->id();\n" + (kolom || '') + "            $table->timestamps();\n        });\n    }\n\n    /**\n     * Reverse the migrations.\n     */\n    public function down(): void\n    {\n        Schema::dropIfExists('" + tabel + "');\n    }\n};\n";
  }
  const LINGKUNGAN = 'APP_NAME=Laravel\nAPP_ENV=local\nAPP_KEY=\nAPP_DEBUG=true\nAPP_URL=http://localhost\n\nDB_CONNECTION=sqlite\n# DB_HOST=127.0.0.1\n# DB_PORT=3306\n# DB_DATABASE=laravel\n# DB_USERNAME=root\n# DB_PASSWORD=\n\nSESSION_DRIVER=database\nQUEUE_CONNECTION=database\nCACHE_STORE=database\n';
  function laravelAwal(n) {
    return {
      'artisan': '#!/usr/bin/env php\n<?php\n// Pintu masuk perintah artisan (tiruan).\n',
      'composer.json': JSON.stringify({ name: 'laravel/laravel', type: 'project', require: { php: '^8.3', 'laravel/framework': '^13.0', 'laravel/tinker': '^3.0' }, autoload: { 'psr-4': { 'App\\': 'app/', 'Database\\Seeders\\': 'database/seeders/' } } }, null, 4) + '\n',
      'package.json': JSON.stringify({ private: true, type: 'module', scripts: { build: 'vite build', dev: 'vite' }, devDependencies: { tailwindcss: '^4.0.0', vite: '^7.0.0', 'laravel-vite-plugin': '^2.0.0' } }, null, 4) + '\n',
      '.env': LINGKUNGAN.replace('APP_KEY=', 'APP_KEY=base64:tiruan-' + n + '=='), '.env.example': LINGKUNGAN,
      '.gitignore': '/node_modules\n/public/build\n/public/storage\n/vendor\n.env\n.env.backup\n/storage/*.key\n',
      'vite.config.js': "import { defineConfig } from 'vite';\nimport laravel from 'laravel-vite-plugin';\n\nexport default defineConfig({\n    plugins: [laravel({ input: ['resources/css/app.css', 'resources/js/app.js'], refresh: true })],\n});\n",
      'routes/web.php': "<?php\n\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/', function () {\n    return view('welcome');\n});\n",
      'routes/console.php': "<?php\n\nuse Illuminate\\Foundation\\Inspiring;\nuse Illuminate\\Support\\Facades\\Artisan;\n",
      'app/Http/Controllers/Controller.php': '<?php\n\nnamespace App\\Http\\Controllers;\n\nabstract class Controller\n{\n    //\n}\n',
      'app/Models/User.php': "<?php\n\nnamespace App\\Models;\n\nuse Illuminate\\Foundation\\Auth\\User as Authenticatable;\n\nclass User extends Authenticatable\n{\n    protected $fillable = ['name', 'email', 'password'];\n\n    protected $hidden = ['password', 'remember_token'];\n}\n",
      'app/Providers/AppServiceProvider.php': '<?php\n\nnamespace App\\Providers;\n\nuse Illuminate\\Support\\ServiceProvider;\n\nclass AppServiceProvider extends ServiceProvider\n{\n    public function boot(): void\n    {\n        //\n    }\n}\n',
      'bootstrap/app.php': "<?php\n\nuse Illuminate\\Foundation\\Application;\n\nreturn Application::configure(basePath: dirname(__DIR__))\n    ->withRouting(\n        web: __DIR__.'/../routes/web.php',\n        commands: __DIR__.'/../routes/console.php',\n        health: '/up',\n    )->create();\n",
      'config/app.php': "<?php\n\nreturn [\n    'name' => env('APP_NAME', 'Laravel'),\n    'debug' => (bool) env('APP_DEBUG', false),\n    'timezone' => 'UTC',\n];\n",
      'config/database.php': "<?php\n\nreturn [\n    'default' => env('DB_CONNECTION', 'sqlite'),\n];\n",
      'database/database.sqlite': '',
      'database/migrations/0001_01_01_000000_create_users_table.php': migrasiTabel('users', "            $table->string('name');\n            $table->string('email')->unique();\n            $table->string('password');\n"),
      'database/migrations/0001_01_01_000001_create_cache_table.php': migrasiTabel('cache'),
      'database/migrations/0001_01_01_000002_create_jobs_table.php': migrasiTabel('jobs'),
      'database/seeders/DatabaseSeeder.php': '<?php\n\nnamespace Database\\Seeders;\n\nuse Illuminate\\Database\\Seeder;\n\nclass DatabaseSeeder extends Seeder\n{\n    public function run(): void\n    {\n        //\n    }\n}\n',
      'public/index.php': "<?php\n\n// Semua permintaan masuk lewat berkas ini.\nrequire __DIR__.'/../vendor/autoload.php';\n",
      'resources/views/welcome.blade.php': '<!DOCTYPE html>\n<html>\n<head><title>Laravel</title></head>\n<body>\n    <h1>Laravel</h1>\n    <p>Proyekmu sudah jalan. Ubah halaman ini di resources/views/welcome.blade.php.</p>\n</body>\n</html>\n',
      'resources/css/app.css': "@import 'tailwindcss';\n", 'resources/js/app.js': '//\n', 'storage/logs/.gitignore': '*\n!.gitignore\n', 'tests/Feature/ExampleTest.php': '<?php\n\nnamespace Tests\\Feature;\n',
      'vendor/autoload.php': '<?php\n// dibuat oleh Composer (tiruan)\n'
    };
  }

  const AKSI = [['index', 'GET|HEAD', ''], ['store', 'POST', ''], ['create', 'GET|HEAD', '/create'], ['show', 'GET|HEAD', '/{x}'], ['update', 'PUT|PATCH', '/{x}'], ['destroy', 'DELETE', '/{x}'], ['edit', 'GET|HEAD', '/{x}/edit']];
  /** Akhir kurung yang berpasangan dengan teks[i]. */
  function pasangan(s, i) { const b = { '(': ')', '{': '}', '[': ']' }, t = [], buka = s[i]; for (let j = i; j < s.length; j++) { const c = s[j]; if (c === "'" || c === '"') { const k = j++; while (j < s.length && s[j] !== s[k]) { if (s[j] === '\\') j++; j++; } continue; } if (b[c]) t.push(b[c]); else if (c === t[t.length - 1]) { t.pop(); if (!t.length) return j; } } return buka ? s.length : -1; }
  /** Baca Route::… dari berkas rute, termasuk prefix() dan group(). */
  function uraiRute(isi, awalan, namaAwal) {
    const h = [], s = isi.replace(/\/\*[\s\S]*?\*\/|(^|\s)(\/\/|#)[^\n]*/g, '$1');
    for (let i = s.indexOf('Route::'); i !== -1; i = s.indexOf('Route::', i)) {
      let j = i + 7, akhir = j;
      const rantai = [];
      for (;;) { const m = /^\s*(?:->\s*)?(\w+)\s*\(/.exec(s.slice(akhir)); if (!m) break; const b = akhir + m[0].length - 1, t = pasangan(s, b); rantai.push([m[1], s.slice(b + 1, t)]); akhir = t + 1; }
      const isiRantai = function (n) { const x = rantai.find(function (r) { return r[0] === n; }); return x ? x[1] : ''; };
      const kutipan = function (x) { return (/['"]([^'"]*)['"]/.exec(x) || ['', ''])[1]; };
      const gabung = function (u) { return (awalan + '/' + u).replace(/\/+/g, '/').replace(/^\/|\/$/g, '') || '/'; };
      const tengah = (isiRantai('middleware').match(/['"][^'"]+['"]/g) || []).map(function (x) { return x.slice(1, -1); });
      const grup = isiRantai('group');
      if (grup) {
        const b = grup.indexOf('{');
        uraiRute(grup.slice(b + 1, pasangan(grup, b)), gabung(kutipan(isiRantai('prefix'))), namaAwal + kutipan(isiRantai('name'))).forEach(function (r) { r.tengah = tengah.concat(r.tengah); h.push(r); });
      } else if (rantai.length) {
        const cara = rantai[0][0], arg = rantai[0][1];
        if (cara === 'resource' || cara === 'apiResource') {
          const u = kutipan(arg), k = (/(\w+)::class/.exec(arg) || [])[1], par = tunggal(u.split('/').pop()).replace(/-/g, '_');
          const hanya = (isiRantai('only').match(/\w+/g) || []), kecuali = (isiRantai('except').match(/\w+/g) || []).concat(cara === 'apiResource' ? ['create', 'edit'] : []);
          AKSI.forEach(function (x) { if ((hanya.length && hanya.indexOf(x[0]) === -1) || kecuali.indexOf(x[0]) !== -1) return; h.push({ cara: x[1], url: gabung(u + x[2].replace('{x}', '{' + par + '}')), nama: namaAwal + u.replace(/\//g, '.') + '.' + x[0], aksi: k + '@' + x[0], kelas: k, metode: x[0], tengah: tengah }); });
        } else if (/^(get|post|put|patch|delete|any|view|redirect)$/.test(cara)) {
          const kelas = /\[\s*(\w+)::class\s*,\s*['"](\w+)['"]\s*\]/.exec(arg) || /,\s*(\w+)::class/.exec(arg);
          const nm = kutipan(isiRantai('name'));
          h.push({ cara: { get: 'GET|HEAD', any: 'ANY', view: 'GET|HEAD', redirect: 'ANY' }[cara] || cara.toUpperCase(), url: gabung(kutipan(arg)), nama: nm ? namaAwal + nm : '', aksi: kelas ? kelas[1] + (kelas[2] ? '@' + kelas[2] : '') : '', kelas: kelas && kelas[1], metode: kelas ? kelas[2] || '__invoke' : '', isi: kelas ? '' : arg, tampilan: cara === 'view' ? (arg.match(/['"][^'"]*['"]/g) || ['', "''"])[1].slice(1, -1) : '', tengah: tengah });
        }
      }
      i = Math.max(akhir, i + 7);
    }
    return h;
  }
  async function ruteLaravel(ctx, akar) {
    let h = uraiRute(await ctx.fs.readFile(akar + '/routes/web.php'), '', '').map(function (r) { r.tengah = ['web'].concat(r.tengah); return r; });
    if (await ada(ctx, akar + '/routes/api.php')) h = h.concat(uraiRute(await ctx.fs.readFile(akar + '/routes/api.php'), 'api', '').map(function (r) { r.tengah = ['api'].concat(r.tengah); return r; }));
    return h;
  }
  function keadaan(os, akar) { os.proyek = os.proyek || {}; return os.proyek[akar] || (os.proyek[akar] = { jalan: [] }); }

  /** Permintaan ke proyek Laravel: hanya jawaban sederhana (teks, view, json) yang ditiru. */
  function jawabLaravel(akar) {
    return async function (w, ctx) {
      const p = decodeURIComponent(w.jalur).replace(/^\/|\/$/g, '') || '/', S = 'PHP/8.4', rute = await ruteLaravel(ctx, akar);
      if (p === 'up') return { kode: 200, server: S, isi: 'Application up\n' };
      const cocok = rute.filter(function (r) { return new RegExp('^' + r.url.replace(/[.+^$()|[\]\\]/g, '\\$&').replace(/\/?\{\w+\?\}/g, '(?:/[^/]+)?').replace(/\{\w+\}/g, '[^/]+') + '$').test(p); });
      if (!cocok.length) return { kode: 404, server: S, isi: '<!DOCTYPE html>\n<title>Not Found</title>\n<h1>404 | Not Found</h1>\n' };
      let cara = w.cara;
      const palsu = /(?:^|&)_method=(\w+)/.exec(w.badan || '');
      if (cara === 'POST' && palsu) cara = palsu[1].toUpperCase();
      const r = cocok.find(function (x) { return x.cara === 'ANY' || x.cara.split('|').indexOf(cara) !== -1; });
      if (!r) return { kode: 405, server: S, isi: 'The ' + cara + ' method is not supported for route ' + p + '. Supported methods: ' + cocok.map(function (x) { return x.cara.replace('|', ', '); }).join(', ') + '.\n' };
      if (w.cara !== 'GET' && w.cara !== 'HEAD' && r.tengah[0] === 'web' && !/_token=/.test(w.badan || '')) return { kode: 419, server: S, isi: '<!DOCTYPE html>\n<title>Page Expired</title>\n<h1>419 | Page Expired</h1>\n<!-- formulirnya belum membawa @csrf -->\n' };
      let isi = r.isi || '';
      if (r.kelas) {
        const f = akar + '/app/Http/Controllers/' + r.kelas + '.php';
        if (!(await ada(ctx, f))) return { kode: 500, server: S, isi: 'Target class [App\\Http\\Controllers\\' + r.kelas + '] does not exist.\n' };
        const k = await ctx.fs.readFile(f), m = new RegExp('function\\s+' + r.metode + '\\s*\\([^)]*\\)[^{]*\\{').exec(k);
        if (!m) return { kode: 500, server: S, isi: 'Method App\\Http\\Controllers\\' + r.kelas + '::' + r.metode + ' does not exist.\n' };
        isi = k.slice(m.index + m[0].length, pasangan(k, m.index + m[0].length - 1));
      }
      const t = r.tampilan || (/\bview\(\s*['"]([\w./-]+)['"]/.exec(isi) || [])[1];
      if (t) {
        const f = akar + '/resources/views/' + t.replace(/\./g, '/') + '.blade.php';
        if (!(await ada(ctx, f))) return { kode: 500, server: S, isi: 'View [' + t + '] not found.\n' };
        return { kode: 200, server: S, isi: (await ctx.fs.readFile(f)).replace(/@csrf/g, '<input type="hidden" name="_token" value="contoh">').replace(/@method\(['"](\w+)['"]\)/g, '<input type="hidden" name="_method" value="$1">').replace(/\{\{--[\s\S]*?--\}\}/g, '') };
      }
      const x = /(?:return|=>)\s*(?:response\(\)->json\(\s*)?(\[[\s\S]*?\]|'[^']*'|"[^"$]*")\s*\)?\s*(?:;|$)/.exec(isi.trim());
      if (x && /^['"]/.test(x[1])) return { kode: 200, server: S, isi: x[1].slice(1, -1) + '\n' };
      if (x) { const j = await P.jalankan('php', '<?php echo json_encode(' + x[1] + ');', '', {}, ctx); if (!j.e) return { kode: 200, server: S, jenis: 'application/json', isi: j.o + '\n' }; }
      return { kode: 200, server: S, isi: 'Rute ini dilayani ' + (r.aksi || 'sebuah closure') + '.\n(terminal ini hanya bisa meniru jawaban berupa teks, view, atau array sederhana)\n' };
    };
  }

  const PEMBUAT = {
    controller: ['app/Http/Controllers/', 'Controller'], model: ['app/Models/', 'Model'], request: ['app/Http/Requests/', 'Request'], middleware: ['app/Http/Middleware/', 'Middleware'], seeder: ['database/seeders/', 'Seeder'],
    factory: ['database/factories/', 'Factory'], resource: ['app/Http/Resources/', 'Resource'], policy: ['app/Policies/', 'Policy'], command: ['app/Console/Commands/', 'Console command'], event: ['app/Events/', 'Event'], job: ['app/Jobs/', 'Job'], mail: ['app/Mail/', 'Mailable'], test: ['tests/Feature/', 'Test'], component: ['app/View/Components/', 'Component'], view: ['resources/views/', 'View']
  };
  function isiKelas(jenis, n, opsi) {
    const ruang = function (x) { return '<?php\n\nnamespace ' + x + ';\n\n'; };
    if (jenis === 'model') return ruang('App\\Models') + 'use Illuminate\\Database\\Eloquent\\Model;\n\nclass ' + n + ' extends Model\n{\n    //\n}\n';
    if (jenis === 'request') return ruang('App\\Http\\Requests') + 'use Illuminate\\Foundation\\Http\\FormRequest;\n\nclass ' + n + ' extends FormRequest\n{\n    public function authorize(): bool\n    {\n        return false;\n    }\n\n    public function rules(): array\n    {\n        return [\n            //\n        ];\n    }\n}\n';
    if (jenis === 'middleware') return ruang('App\\Http\\Middleware') + 'use Closure;\nuse Illuminate\\Http\\Request;\nuse Symfony\\Component\\HttpFoundation\\Response;\n\nclass ' + n + '\n{\n    public function handle(Request $request, Closure $next): Response\n    {\n        return $next($request);\n    }\n}\n';
    if (jenis === 'seeder') return ruang('Database\\Seeders') + 'use Illuminate\\Database\\Seeder;\n\nclass ' + n + ' extends Seeder\n{\n    public function run(): void\n    {\n        //\n    }\n}\n';
    if (jenis === 'view') return '<div>\n    <!-- ' + n + ' -->\n</div>\n';
    if (jenis === 'controller') {
      const m = opsi.model, v = m && '$' + m[0].toLowerCase() + m.slice(1);
      const f = function (nm, par, ket) { return '    /**\n     * ' + ket + '\n     */\n    public function ' + nm + '(' + par + ')\n    {\n        //\n    }\n'; };
      const obj = m ? m + ' ' + v : 'string $id';
      const isi = !opsi.resource && !opsi.api ? '    //\n' : [f('index', '', 'Display a listing of the resource.'), opsi.api ? '' : f('create', '', 'Show the form for creating a new resource.'), f('store', 'Request $request', 'Store a newly created resource in storage.'), f('show', obj, 'Display the specified resource.'), opsi.api ? '' : f('edit', obj, 'Show the form for editing the specified resource.'), f('update', 'Request $request, ' + obj, 'Update the specified resource in storage.'), f('destroy', obj, 'Remove the specified resource from storage.')].filter(Boolean).join('\n');
      return ruang('App\\Http\\Controllers') + (m ? 'use App\\Models\\' + m + ';\n' : '') + 'use Illuminate\\Http\\Request;\n\nclass ' + n + ' extends Controller\n{\n' + isi + '}\n';
    }
    return '<?php\n\nclass ' + n + '\n{\n    //\n}\n';
  }

  async function artisan(a, os, ctx) {
    const o = P.pilah(a, ['path', 'model', 'table', 'create', 'port', 'class', 'step']), apa = o._[0], n = o._[1], akar = ctx.cwd, S = keadaan(os, akar);
    const migrasi = async function () { return (await ctx.fs.readdir(akar + '/database/migrations')).filter(function (x) { return /\.php$/.test(x); }).map(function (x) { return x.slice(0, -4); }).sort(); };
    if (!apa || apa === 'list') return 'Laravel Framework 13.4.0\n\nPerintah yang tersedia di terminal ini:\n  make:model, make:controller, make:migration, make:request, make:seeder,\n  make:middleware, make:view, make:factory, make:policy, make:test\n  migrate, migrate:status, migrate:rollback, migrate:fresh, db:seed\n  route:list, route:cache, route:clear, view:clear, config:clear, optimize:clear\n  serve, key:generate, install:api, storage:link, about\n';
    if (o.version || o.V) return 'Laravel Framework 13.4.0\n';
    if (apa.indexOf('make:') === 0) {
      const jenis = apa.slice(5), pem = PEMBUAT[jenis];
      if (jenis !== 'migration' && !pem) throw salah(os, 'Command "' + apa + '" is not defined.');
      if (!n) throw gagal('Not enough arguments (missing: "name").');
      if (jenis === 'migration') {
        const f = 'database/migrations/' + stempel() + '_' + ular(n) + '.php', m = /^create_(\w+)_table$/.exec(ular(n)), t = m ? m[1] : (/_(?:to|from|in)_(\w+?)(?:_table)?$/.exec(ular(n)) || [])[1];
        const c = typeof o.create === 'string' ? o.create : m && m[1];
        await tulis(ctx, akar + '/' + f, c ? migrasiTabel(c) : migrasiTabel(o.table || t || 'tabel').replace(/Schema::create\((.*)/, 'Schema::table($1').replace(/            \$table->id\(\);\n            \$table->timestamps\(\);/, '            //').replace(/Schema::dropIfExists\('([^']*)'\);/, "Schema::table('$1', function (Blueprint $table) {\n            //\n        });"));
        return info(os, 'Migration [' + f + '] created successfully.');
      }
      const f = pem[0] + (jenis === 'view' ? n.replace(/\./g, '/') + '.blade.php' : n + '.php');
      if (await ada(ctx, akar + '/' + f)) throw salah(os, pem[1] + ' already exists.');
      const semua = o.a || o.all;
      await tulis(ctx, akar + '/' + f, isiKelas(jenis, P.nama(n), { model: typeof o.model === 'string' ? o.model : '', resource: o.r || o.resource || o.model, api: o.api }));
      let h = info(os, pem[1] + ' [' + f + '] created successfully.');
      if (jenis === 'model') {
        if (o.f || o.factory || semua) h += (await artisan(['make:factory', n + 'Factory'], os, ctx)).replace(/^\n/, '');
        if (o.m || o.migration || semua) h += (await artisan(['make:migration', 'create_' + jamak(ular(n)) + '_table'], os, ctx)).replace(/^\n/, '');
        if (o.s || o.seed || semua) h += (await artisan(['make:seeder', n + 'Seeder'], os, ctx)).replace(/^\n/, '');
        if (o.c || o.controller || o.r || semua) h += (await artisan(['make:controller', n + 'Controller'].concat(o.r || semua ? ['--model=' + n] : [], o.api ? ['--api'] : []), os, ctx)).replace(/^\n/, '');
      }
      return h;
    }
    const lingkungan = (await ada(ctx, akar + '/.env')) ? await ctx.fs.readFile(akar + '/.env') : null;
    if (/^(migrate|db:)/.test(apa)) {
      const db = lingkungan && /^DB_CONNECTION=(\w+)/m.exec(lingkungan), nm = lingkungan && /^DB_DATABASE=(\S+)/m.exec(lingkungan);
      if (db && db[1] === 'mysql' && (!nm || !os.layanan.mysql.aktif)) throw salah(os, 'SQLSTATE[HY000] [' + (nm ? '2002' : '1049') + '] ' + (nm ? 'Connection refused' : "Unknown database") + ' (Connection: mysql)\n   Periksa DB_HOST, DB_DATABASE, DB_USERNAME, dan DB_PASSWORD di berkas .env.');
    }
    if (apa === 'migrate' || apa === 'migrate:fresh' || apa === 'migrate:refresh') {
      let h = '';
      if (apa !== 'migrate') { S.jalan = []; h += '\n' + titik('Dropping all tables', milidetik() + ' ' + warna(os, 32, 'DONE')) + '\n'; }
      const baru = (await migrasi()).filter(function (m) { return !S.jalan.some(function (x) { return x.nama === m; }); });
      if (!baru.length) return info(os, 'Nothing to migrate.');
      if (!S.jalan.length) h += info(os, 'Preparing database.') + titik('Creating migration table', milidetik() + ' ' + warna(os, 32, 'DONE')) + '\n';
      h += info(os, 'Running migrations.');
      const b = S.jalan.reduce(function (x, y) { return Math.max(x, y.batch); }, 0) + 1;
      for (const m of baru) {
        const isi = await ctx.fs.readFile(akar + '/database/migrations/' + m + '.php'), t = (/Schema::create\(\s*'(\w+)'/.exec(isi) || [])[1];
        if (t && S.jalan.some(function (x) { return x.tabel === t; })) { h += titik(m, milidetik() + ' ' + warna(os, 31, 'FAIL')) + '\n'; throw gagal(h + "\n   Illuminate\\Database\\QueryException\n\n  SQLSTATE[42S01]: Base table or view already exists: 1050 Table '" + t + "' already exists\n"); }
        S.jalan.push({ nama: m, batch: b, tabel: t });
        h += titik(m, milidetik() + ' ' + warna(os, 32, 'DONE')) + '\n';
      }
      return h + '\n' + (o.seed ? info(os, 'Seeding database.') : '');
    }
    if (apa === 'migrate:status') { const m = await migrasi(); return '\n' + titik('Migration name', 'Batch / Status') + '\n' + m.map(function (x) { const j = S.jalan.find(function (y) { return y.nama === x; }); return titik(x, j ? '[' + j.batch + '] ' + warna(os, 32, 'Ran') : warna(os, 33, 'Pending')); }).join('\n') + '\n\n'; }
    if (apa === 'migrate:rollback' || apa === 'migrate:reset') {
      if (!S.jalan.length) return info(os, 'Nothing to rollback.');
      const b = S.jalan.reduce(function (x, y) { return Math.max(x, y.batch); }, 0), k = o.step ? S.jalan.slice(-Number(o.step)) : S.jalan.filter(function (x) { return apa === 'migrate:reset' || x.batch === b; });
      S.jalan = S.jalan.filter(function (x) { return k.indexOf(x) === -1; });
      return info(os, 'Rolling back migrations.') + k.slice().reverse().map(function (x) { return titik(x.nama, milidetik() + ' ' + warna(os, 32, 'DONE')) + '\n'; }).join('') + '\n';
    }
    if (apa === 'db:seed') return info(os, 'Seeding database.') + (o.class ? titik('Database\\Seeders\\' + o.class, milidetik() + ' DONE') + '\n' : '');
    if (apa === 'route:list') {
      let r = await ruteLaravel(ctx, akar);
      r.push({ cara: 'GET|HEAD', url: 'up', nama: '', aksi: '', tengah: [] });
      if (o.path) r = r.filter(function (x) { return x.url.indexOf(o.path) !== -1; });
      if (o['except-vendor']) r = r.filter(function (x) { return x.url !== 'up'; });
      if (!r.length) throw salah(os, "Your application doesn't have any routes matching the given criteria.");
      r.sort(function (x, y) { return x.url < y.url ? -1 : x.url > y.url ? 1 : 0; });
      return '\n' + r.map(function (x) { return titik(kiri(x.cara, 10) + x.url, [x.nama, x.aksi].filter(Boolean).join(' › '), 92).replace(/ $/, ''); }).join('\n') + '\n\n' + ' '.repeat(Math.max(0, 74 - String(r.length).length)) + 'Showing [' + r.length + '] routes\n';
    }
    if (apa === 'serve') { const p = String(o.port || 8000); return P.peladen(os, ctx, p, 'php artisan serve', info(os, 'Server running on [http://127.0.0.1:' + p + '].').replace(/\n$/, ''), jawabLaravel(akar)); }
    if (apa === 'key:generate') { if (lingkungan === null) throw gagal('file_get_contents(' + akar + '/.env): Failed to open stream: No such file or directory\nBuat dulu: cp .env.example .env'); await ctx.fs.writeFile(akar + '/.env', lingkungan.replace(/^APP_KEY=.*$/m, 'APP_KEY=base64:tiruan-' + Date.now() + '==')); return info(os, 'Application key set successfully.'); }
    if (apa === 'install:api') { await tulis(ctx, akar + '/routes/api.php', "<?php\n\nuse Illuminate\\Http\\Request;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/user', function (Request $request) {\n    return $request->user();\n})->middleware('auth:sanctum');\n"); return info(os, 'API scaffolding installed. Please add the [Laravel\\Sanctum\\HasApiTokens] trait to your User model.'); }
    if (apa === 'storage:link') return info(os, 'The [public/storage] link has been connected to [storage/app/public].');
    const RAPI = { 'route:cache': 'Routes cached successfully.', 'route:clear': 'Route cache cleared successfully.', 'view:clear': 'Compiled views cleared successfully.', 'view:cache': 'Blade templates cached successfully.', 'config:clear': 'Configuration cache cleared successfully.', 'config:cache': 'Configuration cached successfully.', 'cache:clear': 'Application cache cleared successfully.', 'optimize:clear': 'Clearing cached bootstrap files.', optimize: 'Caching framework bootstrap, configuration, and metadata.' };
    if (RAPI[apa]) return info(os, RAPI[apa]);
    if (apa === 'about') return '\n' + titik('Environment', '') + '\n' + titik('Laravel Version', '13.4.0') + '\n' + titik('PHP Version', '8.4.14') + '\n' + titik('Debug Mode', 'ENABLED') + '\n' + titik('Database', 'sqlite') + '\n\n';
    if (apa === 'tinker') throw gagal('tinker butuh Laravel sungguhan, jadi belum bisa dicoba di sini.');
    throw salah(os, 'Command "' + apa + '" is not defined.\n\n  Lihat yang tersedia: php artisan list');
  }

  /* ---------- CodeIgniter 4 ---------- */
  function ciAwal(n) {
    return {
      'spark': '#!/usr/bin/env php\n<?php\n// Pintu masuk perintah spark (tiruan).\n',
      'composer.json': JSON.stringify({ name: 'codeigniter4/appstarter', type: 'project', require: { php: '^8.1', 'codeigniter4/framework': '^4.6' }, autoload: { 'psr-4': { 'App\\': 'app/', 'Config\\': 'app/Config/' } } }, null, 4) + '\n',
      'env': '#--------------------------------------------------------------------\n# ENVIRONMENT\n#--------------------------------------------------------------------\n\n# CI_ENVIRONMENT = production\n\n#--------------------------------------------------------------------\n# APP\n#--------------------------------------------------------------------\n\n# app.baseURL = \'\'\n\n#--------------------------------------------------------------------\n# DATABASE\n#--------------------------------------------------------------------\n\n# database.default.hostname = localhost\n# database.default.database = ci4\n# database.default.username = root\n# database.default.password = root\n# database.default.DBDriver = MySQLi\n# database.default.port = 3306\n',
      '.gitignore': '.env\n/vendor/\nwritable/cache/*\nwritable/logs/*\nwritable/session/*\n',
      'app/Config/Routes.php': "<?php\n\nuse CodeIgniter\\Router\\RouteCollection;\n\n/**\n * @var RouteCollection $routes\n */\n$routes->get('/', 'Home::index');\n",
      'app/Config/App.php': "<?php\n\nnamespace Config;\n\nuse CodeIgniter\\Config\\BaseConfig;\n\nclass App extends BaseConfig\n{\n    public string $baseURL = 'http://localhost:8080/';\n}\n",
      'app/Config/Database.php': "<?php\n\nnamespace Config;\n\nuse CodeIgniter\\Database\\Config;\n\nclass Database extends Config\n{\n    public string $defaultGroup = 'default';\n}\n",
      'app/Controllers/BaseController.php': '<?php\n\nnamespace App\\Controllers;\n\nuse CodeIgniter\\Controller;\n\nabstract class BaseController extends Controller\n{\n    protected $helpers = [];\n}\n',
      'app/Controllers/Home.php': "<?php\n\nnamespace App\\Controllers;\n\nclass Home extends BaseController\n{\n    public function index(): string\n    {\n        return view('welcome_message');\n    }\n}\n",
      'app/Views/welcome_message.php': '<!DOCTYPE html>\n<html lang="en">\n<head><title>Welcome to CodeIgniter 4!</title></head>\n<body>\n    <h1>Welcome to CodeIgniter 4</h1>\n    <p>Ubah halaman ini di app/Views/welcome_message.php.</p>\n</body>\n</html>\n',
      'app/Models/.gitkeep': '', 'app/Database/Migrations/.gitkeep': '', 'app/Database/Seeds/.gitkeep': '',
      'public/index.php': "<?php\n\n// Semua permintaan masuk lewat berkas ini.\nrequire __DIR__ . '/../vendor/autoload.php';\n",
      'writable/logs/index.html': '', 'writable/uploads/index.html': '', 'tests/README.md': '# Pengujian\n', 'vendor/autoload.php': '<?php\n// dibuat oleh Composer (tiruan)\n'
    };
  }
  function ruteCi(isi, awalan) {
    const h = [], s = isi.replace(/\/\*[\s\S]*?\*\/|(^|\s)(\/\/|#)[^\n]*/g, '$1');
    const gabung = function (u) { return (awalan + '/' + u).replace(/\/+/g, '/').replace(/^\/|\/$/g, '') || '/'; };
    for (let i = s.indexOf('$routes->'); i !== -1; i = s.indexOf('$routes->', i)) {
      const m = /^\$routes->(\w+)\s*\(/.exec(s.slice(i));
      if (!m) { i += 9; continue; }
      const b = i + m[0].length - 1, t = pasangan(s, b), arg = s.slice(b + 1, t), k = (arg.match(/['"][^'"]*['"]/g) || []).map(function (x) { return x.slice(1, -1); });
      if (m[1] === 'group') { const x = arg.indexOf('{'); h.push.apply(h, ruteCi(arg.slice(x + 1, pasangan(arg, x)), gabung(k[0] || ''))); }
      else if (m[1] === 'resource' || m[1] === 'presenter') {
        const kelas = (/['"]controller['"]\s*=>\s*['"]\\?(?:App\\\\?Controllers\\\\?)?(\w+)/.exec(arg) || [])[1] || k[0][0].toUpperCase() + k[0].slice(1);
        [['GET', '', 'index'], ['GET', '/new', 'new'], ['GET', '/(.*)/edit', 'edit/$1'], ['GET', '/(.*)', 'show/$1'], ['POST', '', 'create'], ['PATCH', '/(.*)', 'update/$1'], ['PUT', '/(.*)', 'update/$1'], ['DELETE', '/(.*)', 'delete/$1']].forEach(function (x) { h.push({ cara: x[0], url: gabung(k[0] + x[1]), aksi: '\\App\\Controllers\\' + kelas + '::' + x[2] }); });
      } else if (/^(get|post|put|patch|delete|add|cli)$/.test(m[1]) && k[1]) h.push({ cara: m[1] === 'add' ? '*' : m[1].toUpperCase(), url: gabung(k[0]), aksi: '\\App\\Controllers\\' + k[1] });
      i = t;
    }
    return h;
  }
  function jawabCi(akar) {
    return async function (w, ctx) {
      const p = decodeURIComponent(w.jalur).replace(/^\/|\/$/g, '') || '/', S = 'PHP/8.4', r = ruteCi(await ctx.fs.readFile(akar + '/app/Config/Routes.php'), '');
      const pola = function (u) { return new RegExp('^' + u.replace(/\(:num\)/g, '(\\d+)').replace(/\(:(?:segment|any|alphanum|alpha|hash)\)/g, '([^/]+)') + '$'); };
      const x = r.find(function (y) { return (y.cara === w.cara || y.cara === '*') && pola(y.url).test(p); });
      if (!x) return { kode: 404, server: S, isi: '<!DOCTYPE html>\n<title>404 - Page Not Found</title>\n<h1>404</h1>\n<p>Can\'t find a route for \'' + w.cara + ': ' + p + '\'.</p>\n' };
      const m = /Controllers\\(\w+)::(\w+)/.exec(x.aksi), f = akar + '/app/Controllers/' + m[1] + '.php';
      if (!(await ada(ctx, f))) return { kode: 404, server: S, isi: '<h1>404</h1>\n<p>Controller or its method is not found: \\App\\Controllers\\' + m[1] + '::' + m[2] + '</p>\n' };
      const k = await ctx.fs.readFile(f), q = new RegExp('function\\s+' + m[2] + '\\s*\\([^)]*\\)[^{]*\\{').exec(k);
      if (!q) return { kode: 404, server: S, isi: '<h1>404</h1>\n<p>Controller method is not found: "' + m[2] + '"</p>\n' };
      const isi = k.slice(q.index + q[0].length, pasangan(k, q.index + q[0].length - 1)), t = (/\bview\(\s*['"]([\w./-]+)['"]/.exec(isi) || [])[1], g = /return\s+'([^']*)'\s*;/.exec(isi);
      if (t) { const v = akar + '/app/Views/' + t + '.php'; if (!(await ada(ctx, v))) return { kode: 500, server: S, isi: 'Invalid file: "' + t + '.php"\n' }; return { kode: 200, server: S, isi: await ctx.fs.readFile(v) }; }
      if (g) return { kode: 200, server: S, isi: g[1] + '\n' };
      const j = /(?:respond|setJSON)\(\s*(\[[\s\S]*?\])\s*[,)]/.exec(isi);
      if (j) { const y = await P.jalankan('php', '<?php echo json_encode(' + j[1] + ', JSON_PRETTY_PRINT);', '', {}, ctx); if (!y.e) return { kode: 200, server: S, jenis: 'application/json; charset=UTF-8', isi: y.o + '\n' }; }
      return { kode: 200, server: S, isi: 'Rute ini dilayani ' + x.aksi + '.\n(terminal ini hanya bisa meniru jawaban berupa teks, view, atau array sederhana)\n' };
    };
  }
  async function spark(a, os, ctx) {
    const o = P.pilah(a, ['port', 'table']), apa = o._[0], n = o._[1], akar = ctx.cwd, S = keadaan(os, akar);
    const kepala = '\nCodeIgniter v4.6.3 Command Line Tool - Server Time: ' + new Date().toISOString().slice(0, 19).replace('T', ' ') + ' UTC+00:00\n\n';
    if (!apa || apa === 'list') return kepala + 'Perintah yang tersedia di terminal ini:\n  make:controller, make:model, make:migration, make:seeder, make:filter\n  migrate, migrate:status, migrate:rollback, migrate:refresh, db:seed\n  routes, serve, key:generate, env, cache:clear\n';
    if (apa === '--version') return kepala;
    const env = (await ada(ctx, akar + '/.env')) ? await ctx.fs.readFile(akar + '/.env') : '';
    if (apa === 'env') { if (!n) return kepala + 'Your environment is currently set as ' + ((/^CI_ENVIRONMENT\s*=\s*(\w+)/m.exec(env) || [])[1] || 'production') + '.\n'; await ctx.fs.writeFile(akar + '/.env', env ? env.replace(/^#?\s*CI_ENVIRONMENT.*$/m, 'CI_ENVIRONMENT = ' + n) : (await ctx.fs.readFile(akar + '/env')).replace(/^#?\s*CI_ENVIRONMENT.*$/m, 'CI_ENVIRONMENT = ' + n)); return kepala + 'Environment is successfully changed to "' + n + '".\n'; }
    if (apa.indexOf('make:') === 0) {
      const j = apa.slice(5);
      if (!n) throw gagal(kepala + 'Tulis juga namanya, misalnya: php spark ' + apa + ' Produk');
      const F = { controller: 'Controllers/' + n, model: 'Models/' + n, seeder: 'Database/Seeds/' + n, filter: 'Filters/' + n, migration: 'Database/Migrations/' + stempel('-').replace(/-(\d{6})$/, '-$1') + '_' + n }[j];
      if (!F) throw gagal(kepala + 'Command "' + apa + '" not found.');
      const f = akar + '/app/' + F + '.php';
      if (await ada(ctx, f)) throw gagal(kepala + 'File exists: APPPATH/' + F + '.php');
      const ruang = function (x, pakai) { return '<?php\n\nnamespace App\\' + x + ';\n\n' + pakai; }, kosong = function (m, p, t) { return '    public function ' + m + '(' + (p || '') + ')' + (t || '') + '\n    {\n        //\n    }\n'; };
      const isi = j === 'controller' ? ruang('Controllers', (o.restful ? 'use CodeIgniter\\RESTful\\ResourceController;' : 'use App\\Controllers\\BaseController;') + '\nuse CodeIgniter\\HTTP\\ResponseInterface;\n\n') + 'class ' + n + ' extends ' + (o.restful ? 'ResourceController' : 'BaseController') + '\n{\n' + (o.restful ? [['index'], ['show', '$id = null'], ['new'], ['create'], ['edit', '$id = null'], ['update', '$id = null'], ['delete', '$id = null']].map(function (m) { return kosong(m[0], m[1]); }).join('\n') : kosong('index')) + '}\n'
        : j === 'model' ? ruang('Models', 'use CodeIgniter\\Model;\n\n') + 'class ' + n + " extends Model\n{\n    protected $table            = '" + (o.table || jamak(ular(n).replace(/_?model$/, ''))) + "';\n    protected $primaryKey       = 'id';\n    protected $useAutoIncrement = true;\n    protected $returnType       = 'array';\n    protected $useSoftDeletes   = false;\n    protected $allowedFields    = [];\n\n    protected $useTimestamps = false;\n\n    protected $validationRules      = [];\n    protected $validationMessages   = [];\n}\n"
        : j === 'migration' ? ruang('Database\\Migrations', 'use CodeIgniter\\Database\\Migration;\n\n') + 'class ' + n + ' extends Migration\n{\n' + kosong('up') + '\n' + kosong('down') + '}\n'
        : j === 'seeder' ? ruang('Database\\Seeds', 'use CodeIgniter\\Database\\Seeder;\n\n') + 'class ' + n + ' extends Seeder\n{\n' + kosong('run') + '}\n'
        : ruang('Filters', 'use CodeIgniter\\Filters\\FilterInterface;\nuse CodeIgniter\\HTTP\\RequestInterface;\nuse CodeIgniter\\HTTP\\ResponseInterface;\n\n') + 'class ' + n + ' implements FilterInterface\n{\n' + kosong('before', 'RequestInterface $request, $arguments = null') + '\n' + kosong('after', 'RequestInterface $request, ResponseInterface $response, $arguments = null') + '}\n';
      await tulis(ctx, f, isi);
      return kepala + warna(os, 32, 'File created: APPPATH/' + F + '.php') + '\n';
    }
    if (apa === 'routes') {
      const r = ruteCi(await ctx.fs.readFile(akar + '/app/Config/Routes.php'), ''), kol = [['Method', 'cara'], ['Route', 'url'], ['Handler', 'aksi']].map(function (k) { return [k[0], k[1], Math.max.apply(null, [k[0].length].concat(r.map(function (x) { return x[k[1]].length; })))]; });
      const garis = '+' + kol.map(function (k) { return '-'.repeat(k[2] + 2); }).join('+') + '+\n';
      return kepala + garis + '|' + kol.map(function (k) { return ' ' + kiri(k[0], k[2]) + ' '; }).join('|') + '|\n' + garis + r.map(function (x) { return '|' + kol.map(function (k) { return ' ' + kiri(x[k[1]], k[2]) + ' '; }).join('|') + '|\n'; }).join('') + garis;
    }
    if (apa === 'serve') { const p = String(o.port || 8080); return P.peladen(os, ctx, p, 'php spark serve', kepala + 'CodeIgniter development server started on http://localhost:' + p + '\n', jawabCi(akar)); }
    if (apa === 'key:generate') return kepala + 'Application\'s new encryption key was successfully set.\n';
    if (apa === 'cache:clear') return kepala + 'Cache cleared.\n';
    if (/^(migrate|db:)/.test(apa)) {
      if (!/^\s*database\.default\.database\s*=\s*\S+/m.test(env)) throw gagal(kepala + "Unable to connect to the database.\nMain connection [MySQLi]: Access denied for user ''@'localhost' (using password: NO)\n\nDatabasenya belum diatur. Salin env menjadi .env (cp env .env), lalu hapus tanda # di baris database.default.");
      if (!os.layanan.mysql.aktif) throw gagal(kepala + 'Unable to connect to the database.\nMain connection [MySQLi]: Connection refused\n\nServer MySQL-nya mati. Nyalakan: sudo systemctl start mysql');
      const m = (await ctx.fs.readdir(akar + '/app/Database/Migrations')).filter(function (x) { return /\.php$/.test(x); }).sort();
      const kelas = function (x) { return '(App) ' + x.replace(/_(.*)\.php$/, '_App\\Database\\Migrations\\$1'); };
      if (apa === 'migrate' || apa === 'migrate:refresh') {
        if (apa === 'migrate:refresh') S.jalan = [];
        const baru = m.filter(function (x) { return !S.jalan.some(function (y) { return y.nama === x; }); }), b = S.jalan.reduce(function (x, y) { return Math.max(x, y.batch); }, 0) + 1;
        baru.forEach(function (x) { S.jalan.push({ nama: x, batch: b }); });
        return kepala + 'Running all new migrations...\n' + baru.map(function (x) { return '\tRunning: ' + kelas(x) + '\n'; }).join('') + warna(os, 32, 'Migrations complete.') + '\n';
      }
      if (apa === 'migrate:rollback') { const b = S.jalan.reduce(function (x, y) { return Math.max(x, y.batch); }, 0), k = S.jalan.filter(function (x) { return x.batch === b; }); S.jalan = S.jalan.filter(function (x) { return x.batch !== b; }); return kepala + 'Rolling back migrations to batch: ' + Math.max(0, b - 1) + '\n' + k.reverse().map(function (x) { return '\tRolling back: ' + kelas(x.nama) + '\n'; }).join('') + 'Done rolling back migrations.\n'; }
      if (apa === 'migrate:status') return kepala + kiri('Namespace', 12) + kiri('Version', 20) + kiri('Filename', 28) + 'Batch\n' + m.map(function (x) { const j = S.jalan.find(function (y) { return y.nama === x; }), p = /^([\d-]+)_(.*)\.php$/.exec(x); return kiri('App', 12) + kiri(p[1], 20) + kiri(p[2], 28) + (j ? j.batch : '---') + '\n'; }).join('');
      return kepala + 'Seeded: App\\Database\\Seeds\\' + (n || '') + '\n';
    }
    throw gagal(kepala + 'Command "' + apa + '" not found.');
  }

  /* ---------- npm ---------- */
  D.npm = async function (a, os, ctx) {
    const o = P.pilah(a, []), apa = o._[0], f = ctx.cwd + '/package.json';
    if (o.v || o.version) return '11.6.2\n';
    if (apa === 'init' && !(o._[1])) {
      if (await ada(ctx, f)) return 'package.json sudah ada.\n';
      const isi = JSON.stringify({ name: P.nama(ctx.cwd).toLowerCase() || 'proyek', version: '1.0.0', main: 'index.js', scripts: { test: 'echo "Error: no test specified" && exit 1' }, keywords: [], author: '', license: 'ISC', description: '' }, null, 2) + '\n';
      await tulis(ctx, f, isi);
      return 'Wrote to ' + f + ':\n\n' + isi;
    }
    if (apa === 'create' || (apa === 'init' && o._[1])) {
      const n = o._[2] || 'proyek-vite';
      if (!/^vite(@|$)/.test(o._[1] || '')) throw gagal('Di terminal ini baru ada: npm create vite@latest NAMA');
      await pasangBerkas(ctx, urai(ctx.cwd, n), { 'package.json': JSON.stringify({ name: n, private: true, version: '0.0.0', type: 'module', scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' }, devDependencies: { vite: '^7.0.0' } }, null, 2) + '\n', 'index.html': '<!doctype html>\n<html lang="id">\n  <head><title>' + n + '</title></head>\n  <body>\n    <div id="app"></div>\n    <script type="module" src="/src/main.js"></script>\n  </body>\n</html>\n', 'src/main.js': "document.querySelector('#app').innerHTML = '<h1>Halo Vite!</h1>'\n", '.gitignore': 'node_modules\ndist\n' });
      return 'Scaffolding project in ' + urai(ctx.cwd, n) + '...\n\nDone. Now run:\n\n  cd ' + n + '\n  npm install\n  npm run dev\n';
    }
    if (!(await ada(ctx, f)) && !/^(i|install|add)$/.test(apa || '')) { if (!apa) return 'npm <command>\n\nYang tersedia di sini: init, install, uninstall, run, start, test, list, create vite\n'; throw gagal('npm error code ENOENT\nnpm error syscall open\nnpm error path ' + f + '\nnpm error enoent Could not read package.json. Buat dulu dengan: npm init -y', 254); }
    const j = (await ada(ctx, f)) ? JSON.parse(await ctx.fs.readFile(f)) : {};
    if (/^(i|install|add|ci)$/.test(apa)) {
      const n = o._.slice(1), k = o.D || o['save-dev'] ? 'devDependencies' : 'dependencies';
      n.forEach(function (x) { const m = /^(@?[^@]+)(?:@(.+))?$/.exec(x); j[k] = j[k] || {}; j[k][m[1]] = m[2] && m[2] !== 'latest' ? m[2] : VERSI[m[1]] || '^1.0.0'; });
      if (n.length) await tulis(ctx, f, JSON.stringify(j, null, 2) + '\n');
      const semua = Object.assign({}, j.dependencies, j.devDependencies);
      for (const x of Object.keys(semua)) await tulis(ctx, ctx.cwd + '/node_modules/' + x + '/package.json', JSON.stringify({ name: x, version: semua[x].replace(/^\D*/, '') }) + '\n');
      await tulis(ctx, ctx.cwd + '/package-lock.json', JSON.stringify({ name: j.name || P.nama(ctx.cwd), lockfileVersion: 3, packages: semua }, null, 2) + '\n');
      await P.tidur(300);
      const b = Object.keys(semua).length;
      return '\nadded ' + (n.length || b) + ' package' + ((n.length || b) === 1 ? '' : 's') + ', and audited ' + (b + 1) + ' packages in 1s\n\nfound 0 vulnerabilities\n';
    }
    if (/^(uninstall|remove|rm|un)$/.test(apa)) { o._.slice(1).forEach(function (x) { if (j.dependencies) delete j.dependencies[x]; if (j.devDependencies) delete j.devDependencies[x]; }); await tulis(ctx, f, JSON.stringify(j, null, 2) + '\n'); for (const x of o._.slice(1)) await ctx.fs.rm(ctx.cwd + '/node_modules/' + x, { recursive: true, force: true }); return '\nremoved ' + (o._.length - 1) + ' package\n'; }
    if (/^(list|ls)$/.test(apa)) { const x = Object.assign({}, j.dependencies, j.devDependencies), k = Object.keys(x); return (j.name || '') + '@' + (j.version || '') + ' ' + ctx.cwd + '\n' + (k.length ? k.map(function (n, i) { return (i === k.length - 1 ? '└── ' : '├── ') + n + '@' + x[n].replace(/^\D*/, '') + '\n'; }).join('') : '└── (empty)\n'); }
    if (apa === 'run' || apa === 'start' || apa === 'test' || apa === 'run-script') {
      const n = /^run/.test(apa) ? o._[1] : apa, s = (j.scripts || {})[n];
      if (!n) return 'Scripts available in ' + (j.name || '') + ' via `npm run`:\n' + Object.keys(j.scripts || {}).map(function (x) { return '  ' + x + '\n    ' + j.scripts[x] + '\n'; }).join('');
      if (!s) throw gagal('npm error Missing script: "' + n + '"\nnpm error\nnpm error To see a list of scripts, run:\nnpm error   npm run');
      const kepala = '\n> ' + (j.name || '') + '@' + (j.version || '0.0.0') + ' ' + n + '\n> ' + s + '\n\n';
      if (/^vite build/.test(s)) { await tulis(ctx, ctx.cwd + (await ada(ctx, ctx.cwd + '/artisan') ? '/public/build/manifest.json' : '/dist/index.html'), '{}\n'); return kepala + 'vite v7.1.0 building for production...\n✓ 2 modules transformed.\n✓ built in 412ms\n'; }
      if (/^vite/.test(s)) { const r = await P.peladen(os, ctx, '5173', 'vite', '\n  VITE v7.1.0  ready in 320 ms\n\n  ➜  Local:   http://localhost:5173/\n', P.statis(os, ctx, ctx.cwd, 'vite')); r.o = kepala; return r; }
      const r = await ctx.exec(s, { cwd: ctx.cwd });
      return { o: kepala + r.stdout, e: r.stderr, k: r.exitCode };
    }
    throw gagal('Unknown command: "' + apa + '"');
  };
  const VERSI = { express: '^5.1.0', vite: '^7.1.0', vue: '^3.5.0', react: '^19.1.0', 'react-dom': '^19.1.0', typescript: '^5.9.0', axios: '^1.11.0', bootstrap: '^5.3.7', alpinejs: '^3.14.0', tailwindcss: '^4.1.0', jest: '^30.0.0', eslint: '^9.33.0', nodemon: '^3.1.0', dotenv: '^17.2.0', mysql2: '^3.14.0', cors: '^2.8.5' };
  D.npx = async function (a, os, ctx) { if (a[0] === 'tsc' || a[0] === 'vite') return a[0] === 'tsc' ? D.tsc(a.slice(1), os, ctx) : D.npm(['run', 'dev'], os, ctx); throw gagal('npx: hanya tsc dan vite yang ditiru di sini.'); };
  D.yarn = D.pnpm = async function () { throw gagal('Di terminal ini pakai npm.'); };
})();
