/* ============================================================
   highlight.js — dua alat pengubah teks menjadi HTML:
     1) hl(kode, bahasa) → pewarnaan syntax C / C++ / Python
     2) fmt(teks)        → pemformat teks mini untuk materi
   Nol dependensi, jalan penuh secara offline.
   ============================================================ */

/* ---------- util ---------- */
function esc(s) {
  return String(s).replace(/[&<>]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c];
  });
}

/* ---------- 1. Syntax highlighter ---------- */

const KW_C = [
  'auto','break','case','char','const','continue','default','do','double','else','enum',
  'extern','float','for','goto','if','inline','int','long','register','return','short',
  'signed','sizeof','static','struct','switch','typedef','union','unsigned','void',
  'volatile','while','bool','size_t','NULL','true','false'
];

const KW_CPP = KW_C.concat([
  'class','public','private','protected','virtual','override','final','new','delete',
  'this','namespace','using','template','typename','try','catch','throw','nullptr',
  'friend','operator','explicit','constexpr','static_cast','dynamic_cast','const_cast',
  'reinterpret_cast','string','vector','map','set','pair','stack','queue','deque','bool'
]);

const KW_PY = [
  'and','as','assert','async','await','break','class','continue','def','del','elif',
  'else','except','False','finally','for','from','global','if','import','in','is',
  'lambda','None','nonlocal','not','or','pass','raise','return','self','True','try',
  'while','with','yield','match','case'
];

const KW_JAVA = [
  'abstract','assert','boolean','break','byte','case','catch','char','class','const',
  'continue','default','do','double','else','enum','extends','final','finally','float',
  'for','if','implements','import','instanceof','int','interface','long','native','new',
  'package','private','protected','public','return','short','static','strictfp','super',
  'switch','synchronized','this','throw','throws','transient','try','void','volatile',
  'while','true','false','null','var','record','String','System','ArrayList','List','Map'
];

const KW_JS = [
  'async','await','break','case','catch','class','const','continue','debugger','default',
  'delete','do','else','export','extends','finally','for','function','get','if','import',
  'in','instanceof','let','new','of','return','set','static','super','switch','this',
  'throw','try','typeof','var','void','while','yield','true','false','null','undefined',
  'NaN','console','Math','JSON','Object','Array','Promise'
];

const KW_VERILOG = [
  'module','endmodule','input','output','inout','wire','reg','logic','assign','always','always_ff',
  'always_comb','initial','begin','end','if','else','case','casez','endcase','default','for',
  'posedge','negedge','parameter','localparam','integer','genvar','generate','endgenerate',
  'function','endfunction','task','endtask','signed'
];

const KW_CS = [
  'abstract','as','base','bool','break','byte','case','catch','char','checked','class',
  'const','continue','decimal','default','delegate','do','double','else','enum','event',
  'explicit','extern','finally','fixed','float','for','foreach','get','goto','if',
  'implicit','in','int','interface','internal','is','lock','long','namespace','new',
  'object','operator','out','override','params','private','protected','public','readonly',
  'ref','return','sbyte','sealed','set','short','sizeof','static','string','struct',
  'switch','this','throw','try','typeof','uint','ulong','ushort','using','var','virtual',
  'void','volatile','while','true','false','null','Console','List','Dictionary'
];

/* SQL ditulis huruf besar sesuai kebiasaan, tetapi orang sering mengetik
   huruf kecil. Daftarnya dibangun sekali lalu digandakan ke huruf kecil,
   supaya `SELECT` dan `select` sama-sama terwarnai tanpa menulis dua kali. */
const KW_SQL_BESAR = [
  'ADD','ALTER','AND','AS','ASC','AUTO_INCREMENT','BETWEEN','BY','CASCADE','CHANGE',
  'CHAR','CHECK','COLUMN','CONSTRAINT','CREATE','DATABASE','DATE','DATETIME','DECIMAL',
  'DEFAULT','DELETE','DESC','DISTINCT','DROP','ELSE','END','EXISTS','FLOAT','FOREIGN',
  'FROM','FULL','GRANT','GROUP','HAVING','IF','IN','INDEX','INNER','INSERT','INT',
  'INTEGER','INTO','IS','JOIN','KEY','LEFT','LIKE','LIMIT','MODIFY','NOT','NULL','ON',
  'OR','ORDER','OUTER','PRIMARY','PRIVILEGES','REFERENCES','RENAME','REVOKE','RIGHT',
  'SELECT','SET','SHOW','TABLE','TEXT','THEN','TO','TRIGGER','TRUNCATE','UNION',
  'UNIQUE','UPDATE','USE','USING','VALUES','VARCHAR','VIEW','WHEN','WHERE','WITH',
  /* PL/SQL Oracle — dipakai topik Basis Data II */
  'BEGIN','BODY','CLOSE','CURSOR','DECLARE','ELSIF','EXCEPTION','EXIT','FETCH',
  'FOR','FUNCTION','IS','LOOP','NUMBER','OPEN','OTHERS','OUT','PACKAGE',
  'PROCEDURE','RAISE','REPLACE','RETURN','VARCHAR2','WHILE'
];
const KW_SQL = KW_SQL_BESAR.concat(
  KW_SQL_BESAR.map(function (k) { return k.toLowerCase(); })
);

/* HTML bukan bahasa pemrograman, jadi yang diwarnai bukan keyword
   melainkan nama atribut. Nama tag ditangani lewat kolom `prep`. */
const KW_HTML = [
  'accept','action','alt','charset','checked','class','cols','content','disabled',
  'for','height','href','id','lang','maxlength','method','name','placeholder',
  'readonly','rel','required','rows','selected','src','style','target','title',
  'type','value','width'
];

/* CSS: yang diwarnai adalah nama properti, bukan keyword bahasa.
   Selector ditangani lewat kolom `prep`. */
const KW_CSS = [
  'align-items','background','background-color','border','border-radius','bottom',
  'box-shadow','box-sizing','color','content','cursor','display','flex','flex-direction',
  'flex-wrap','font-family','font-size','font-weight','gap','grid','grid-template-columns',
  'height','justify-content','left','line-height','margin','max-width','min-height',
  'opacity','overflow','padding','position','right','text-align','text-decoration','top',
  'transform','transition','visibility','width','z-index'
];

/* PHP: variabel selalu berawalan $ dan ditangani lewat kolom `prep`,
   jadi daftar ini murni kata kunci bahasanya. */
const KW_PHP = [
  'abstract','and','array','as','break','callable','case','catch','class','clone',
  'const','continue','declare','default','do','echo','else','elseif','empty',
  'enddeclare','endfor','endforeach','endif','endswitch','endwhile','enum','extends',
  'final','finally','fn','for','foreach','function','global','goto','if','implements',
  'include','include_once','instanceof','insteadof','interface','isset','list','match',
  'namespace','new','or','print','private','protected','public','readonly','require',
  'require_once','return','static','switch','throw','trait','try','unset','use','var',
  'while','xor','yield','true','false','null','int','float','string','bool','void',
  'self','parent','this'
];

const NUM = '\\b(?:0[xXbB][0-9a-fA-F]+|\\d+\\.?\\d*(?:[eE][+-]?\\d+)?)[fFuUlL]*\\b';
const FN  = '\\b[A-Za-z_]\\w*(?=\\s*\\()';

/* Kotlin dan Dart ditambahkan untuk mata kuliah Pemrograman Mobile
   (semester 5): pertemuan 1-8 memakai Kotlin + Jetpack Compose,
   pertemuan 9-16 memakai Dart + Flutter. */
const KW_KOTLIN = [
  'abstract','actual','annotation','as','break','by','catch','class','companion',
  'const','constructor','continue','crossinline','data','do','dynamic',
  'else','enum','expect','external','false','final','finally','for','fun','get',
  'if','import','in','infix','init','inline','inner','interface','internal','is',
  'lateinit','noinline','null','object','open','operator','out','override','package',
  'private','protected','public','reified','return','sealed','set','super','suspend',
  'this','throw','true','try','typealias','val','var','vararg','when','where','while',
  'Boolean','Double','Float','Int','List','Long','Map','Set','String','Unit','Any'
];

const KW_DART = [
  'abstract','as','assert','async','await','break','case','catch','class','const',
  'continue','covariant','default','deferred','do','dynamic','else','enum','export',
  'extends','extension','external','factory','false','final','finally','for','get',
  'hide','if','implements','import','in','interface','is','late','library','mixin',
  'new','null','on','operator','part','required','rethrow','return','sealed','set',
  'show','static','super','switch','sync','this','throw','true','try','typedef',
  'var','void','while','with','yield',
  'bool','double','int','num','String','List','Map','Set','Future','Stream','Widget'
];

const KW_RUST = ['as', 'async', 'await', 'break', 'const', 'continue', 'crate', 'dyn', 'else', 'enum', 'extern', 'false', 'fn', 'for', 'if', 'impl', 'in', 'let', 'loop', 'match', 'mod', 'move', 'mut', 'pub', 'ref', 'return', 'self', 'Self', 'static', 'struct', 'super', 'trait', 'true', 'type', 'unsafe', 'use', 'where', 'while',
  'bool', 'char', 'str', 'String', 'Vec', 'Option', 'Result', 'Box', 'Some', 'None', 'Ok', 'Err', 'i8', 'i16', 'i32', 'i64', 'i128', 'isize', 'u8', 'u16', 'u32', 'u64', 'u128', 'usize', 'f32', 'f64'];

const KW_TS = KW_JS.concat(['abstract', 'any', 'as', 'asserts', 'bigint', 'boolean', 'declare', 'enum', 'implements', 'infer', 'interface',
  'is', 'keyof', 'namespace', 'never', 'number', 'private', 'protected', 'public', 'readonly', 'satisfies', 'string', 'symbol', 'type', 'unique', 'unknown',
  'Record', 'Partial', 'Required', 'Readonly', 'Pick', 'Omit', 'Exclude', 'Extract', 'ReturnType']);

const KW_GO = ['break', 'case', 'chan', 'const', 'continue', 'default', 'defer', 'else', 'fallthrough', 'for', 'func', 'go', 'goto', 'if', 'import',
  'interface', 'map', 'package', 'range', 'return', 'select', 'struct', 'switch', 'type', 'var', 'true', 'false', 'nil', 'bool', 'byte', 'error',
  'float32', 'float64', 'int', 'int32', 'int64', 'rune', 'string', 'uint', 'uint8', 'uint64', 'any'];

const LANGS = {
  ts: {
    nama: 'TypeScript', file: 'main.ts',
    kw: KW_TS,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'|`(?:\\\\[\\s\\S]|[^`\\\\])*`',
    prep: '@[A-Za-z_]\\w*'
  },
  go: {
    nama: 'Go', file: 'main.go',
    kw: KW_GO,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'|`[^`]*`',
    prep: null
  },
  rust: {
    nama: 'Rust', file: 'main.rs',
    kw: KW_RUST,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    /* 'x' huruf, sedangkan 'a tanpa penutup adalah masa berlaku (lihat prep) */
    str: 'b?r?#*"(?:\\\\[\\s\\S]|[^"\\\\])*"#*|b?\'(?:\\\\[^\\n\']+|\\\\\'|[^\'\\\\\\n])\'',
    /* atribut #[...], makro nama!, dan masa berlaku 'a */
    prep: '#!?\\[[^\\]\\n]*\\]|\\b[a-z_]+!(?=[(\\[{])|\'[a-z_]+\\b'
  },
  c: {
    nama: 'C', file: 'contoh.c',
    kw: KW_C,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'',
    prep: '^[ \\t]*#[a-zA-Z_]+(?:[ \\t]*<[^>\\n]*>)?'
  },
  cpp: {
    nama: 'C++', file: 'contoh.cpp',
    kw: KW_CPP,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'',
    prep: '^[ \\t]*#[a-zA-Z_]+(?:[ \\t]*<[^>\\n]*>)?'
  },
  python: {
    nama: 'Python', file: 'contoh.py',
    kw: KW_PY,
    com: '#[^\\n]*',
    str: '"""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|[fFrRbB]{0,2}"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|[fFrRbB]{0,2}\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'',
    prep: null
  },
  csharp: {
    nama: 'C#', file: 'Contoh.cs',
    kw: KW_CS,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    // [@$] mendukung string verbatim @"..." dan interpolasi $"..."
    str: '[@$]{0,2}"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'',
    prep: null
  },
  java: {
    nama: 'Java', file: 'Contoh.java',
    kw: KW_JAVA,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'',
    prep: null
  },
  kotlin: {
    nama: 'Kotlin', file: 'Contoh.kt',
    kw: KW_KOTLIN,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'',
    /* anotasi seperti @Composable dan @Preview diwarnai seperti pengarah */
    prep: '@[A-Za-z_][\\w.]*'
  },
  dart: {
    nama: 'Dart', file: 'contoh.dart',
    kw: KW_DART,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'',
    prep: '@[A-Za-z_][\\w.]*'
  },
  js: {
    nama: 'JavaScript', file: 'contoh.js',
    kw: KW_JS,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    // Template literal `...` jarang ada di materi (backtick sulit ditulis di berkas data), tetapi sering diketik pembaca.
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'|`(?:\\\\[\\s\\S]|[^`\\\\])*`',
    prep: null
  },
  html: {
    nama: 'HTML', file: 'contoh.html',
    kw: KW_HTML,
    com: '<!--[\\s\\S]*?-->',
    str: '"(?:[^"\\n])*"|\'(?:[^\'\\n])*\'',
    // Nama tag pembuka & penutup: <div, </div, <br/
    prep: '<\\/?[a-zA-Z][\\w-]*'
  },
  php: {
    nama: 'PHP', file: 'contoh.php',
    kw: KW_PHP,
    com: '\\/\\/[^\\n]*|#[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"|\'(?:\\\\[\\s\\S]|[^\'\\\\\\n])*\'',
    // Tag pembuka & penutup PHP, plus variabel bertanda $
    prep: '<\\?php|<\\?=|\\?>|\\$[a-zA-Z_]\\w*'
  },
  bash: {
    nama: 'Bash', file: 'contoh.sh',
    kw: ['if', 'then', 'else', 'elif', 'fi', 'for', 'while', 'until', 'do', 'done', 'case', 'esac', 'in',
      'function', 'return', 'exit', 'local', 'export', 'echo', 'cd', 'set', 'read', 'test', 'trap'],
    // Tanda # hanya komentar kalau di awal kata; ${#a} dan $# bukan komentar
    com: '(?<![^\\s;])#[^\\n]*',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\])*"|\'[^\']*\'',
    prep: '\\$\\{[^}\\n]*\\}|\\$[A-Za-z_]\\w*|\\$[0-9#?@*!$]'
  },
  css: {
    nama: 'CSS', file: 'contoh.css',
    kw: KW_CSS,
    com: '\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:[^"\\n])*"|\'(?:[^\'\\n])*\'',
    // Selector & at-rule: .kelas, #id, @media, :hover, ::before
    prep: '@[a-zA-Z-]+|[.#][a-zA-Z_][\\w-]*|::?[a-zA-Z-]+'
  },
  sql: {
    nama: 'SQL', file: 'contoh.sql',
    kw: KW_SQL,
    // SQL punya dua gaya komentar: -- sampai akhir baris, dan /* ... */
    com: '--[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    // Kutip tunggal untuk nilai; kutip ganda dipakai sebagian dialek untuk nama kolom
    str: '\'(?:\'\'|[^\'\\n])*\'|"(?:""|[^"\\n])*"',
    prep: null
  },
  verilog: {
    nama: 'Verilog', file: 'contoh.v',
    kw: KW_VERILOG,
    com: '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/',
    str: '"(?:\\\\[\\s\\S]|[^"\\\\\\n])*"',
    // Bilangan berukuran seperti 4'd9, tugas sistem $display, dan pengarah `timescale
    prep: '\\d+\'s?[bodhBODH][0-9a-fA-FxXzZ_?]+|\\$[a-z]\\w*|`[a-z]\\w*'
  }
};

/* Urutan baku tab bahasa — dikelompokkan per rumpun, bukan abjad.
   Dipakai app.js supaya urutannya seragam di semua topik.

   Enam yang pertama bahasa prosedural. HTML, SQL, dan Verilog ditaruh
   paling akhir karena beda rumpun: HTML bahasa penanda, SQL bahasa
   kueri, dan Verilog menggambarkan rangkaian, bukan urutan perintah. */
const URUTAN_BAHASA = ['c', 'cpp', 'rust', 'csharp', 'java', 'kotlin', 'dart', 'python', 'js', 'ts', 'go', 'php', 'bash', 'html', 'css', 'sql', 'verilog'];

/* regex master dibangun sekali per bahasa lalu disimpan */
const _cache = {};

function _re(lang) {
  if (_cache[lang]) return _cache[lang];
  const L = LANGS[lang];
  const parts = [
    '(?<com>' + L.com + ')',
    '(?<str>' + L.str + ')'
  ];
  if (L.prep) parts.push('(?<prep>' + L.prep + ')');
  parts.push('(?<num>' + NUM + ')');
  parts.push('(?<kw>\\b(?:' + L.kw.join('|') + ')\\b)');
  parts.push('(?<fn>' + FN + ')');
  // Urutan penting: komentar & string diperiksa lebih dulu supaya isinya
  // tidak ikut diwarnai sebagai keyword.
  _cache[lang] = new RegExp(parts.join('|'), 'gm');
  return _cache[lang];
}

const WARNA = { com: 'c-com', str: 'c-str', prep: 'c-prep', num: 'c-num', kw: 'c-key', fn: 'c-fn' };

/** Ubah kode mentah menjadi HTML berwarna. */
function hl(code, lang) {
  if (lang === 'teks') return esc(code);                 // berkas biasa atau gambar dari huruf
  if (!LANGS[lang]) lang = 'cpp';
  const re = _re(lang);
  let out = '', last = 0, m;
  re.lastIndex = 0;

  while ((m = re.exec(code)) !== null) {
    if (m[0] === '') { re.lastIndex++; continue; }        // jaga-jaga anti loop tak berujung
    out += esc(code.slice(last, m.index));
    const g = m.groups;
    const jenis = Object.keys(WARNA).find(function (k) { return g[k] !== undefined; });
    out += '<span class="' + WARNA[jenis] + '">' + esc(m[0]) + '</span>';
    last = re.lastIndex;
  }
  out += esc(code.slice(last));
  return out;
}

/* ---------- 2. Pemformat teks materi ---------- */
/*
   Sintaks yang didukung (sengaja sedikit, biar gampang diingat):
     baris kosong   → paragraf baru
     **tebal**      → huruf tebal
     *miring*       → huruf miring
     `kode`         → kode sebaris
     - item         → daftar berpoin
     1. item        → daftar bernomor (semua baris blok harus bernomor)
*/
function _inline(s) {
  const simpan = [];
  // 1) amankan `kode` dulu supaya isinya tidak kena aturan **tebal**
  //    (penting: kode seperti  int **pp  mengandung ** )
  s = s.replace(/`([^`]+)`/g, function (_, isi) {
    simpan.push('<code class="icode">' + isi + '</code>');
    return '<<' + (simpan.length - 1) + '>>';
  });
  // 2) tebal -- isinya boleh memuat *miring* (bintang tunggal)
  s = s.replace(/\*\*((?:[^*]|\*(?!\*))+)\*\*/g, '<strong>$1</strong>');
  // 3) miring: *kata* -- bintang tidak boleh menempel pada huruf di
  //    luarnya (supaya SQL*Plus atau a*b*c tidak ikut), dan isinya
  //    tidak boleh diawali/diakhiri spasi (supaya 2 * 3 tidak ikut).
  //    Sengaja tanpa lookbehind: Safari lama belum mendukungnya.
  s = s.replace(/(^|[^*\w])\*([^\s*](?:[^*\n]*[^\s*])?)\*(?![*\w])/g, '$1<em>$2</em>');
  // 4) kembalikan kode
  return s.replace(/<<(\d+)>>/g, function (_, i) { return simpan[+i]; });
}

/** Pecah satu baris tabel menjadi selnya. */
function _sel(baris) {
  let s = baris.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  return s.split('|').map(function (x) { return x.trim(); });
}

/** Apakah blok ini tabel bergaya markdown? */
function _tabel(baris) {
  return baris.length >= 2
    && baris.every(function (x) { return x.indexOf('|') >= 0; })
    && /^\|?[\s:|-]*-[\s:|-]*\|?$/.test(baris[1])
    && baris[1].indexOf('|') >= 0;
}

/** Format satu potong teks pendek (sel tabel) tanpa membungkusnya <p>. */
function fmtSebaris(teks) {
  return teks ? _inline(esc(String(teks).trim())) : '';
}

/** Ubah teks materi menjadi HTML paragraf/daftar/tabel. */
function fmt(teks) {
  if (!teks) return '';
  const blok = esc(String(teks).trim()).split(/\n\s*\n/);
  return blok.map(function (b) {
    const baris = b.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    if (baris.length && baris.every(function (x) { return /^-\s+/.test(x); })) {
      return '<ul>' + baris.map(function (x) {
        return '<li>' + _inline(x.replace(/^-\s+/, '')) + '</li>';
      }).join('') + '</ul>';
    }
    // daftar bernomor: setiap baris diawali "1. ", "2. ", ...
    if (baris.length && baris.every(function (x) { return /^\d+\.\s+/.test(x); })) {
      const mulai = parseInt(baris[0], 10);
      return '<ol' + (mulai !== 1 ? ' start="' + mulai + '"' : '') + '>' + baris.map(function (x) {
        return '<li>' + _inline(x.replace(/^\d+\.\s+/, '')) + '</li>';
      }).join('') + '</ol>';
    }
    if (_tabel(baris)) {
      const kepala = _sel(baris[0]);
      const isi = baris.slice(2).map(_sel);
      const lebar = kepala.length;
      let h = '<div class="tbl-gulir"><table class="tbl">';
      h += '<thead><tr>' + kepala.map(function (s) {
        return '<th>' + _inline(s) + '</th>';
      }).join('') + '</tr></thead><tbody>';
      h += isi.map(function (r) {
        // samakan jumlah sel supaya tabelnya tidak rusak
        while (r.length < lebar) r.push('');
        return '<tr>' + r.slice(0, lebar).map(function (s) {
          return '<td>' + _inline(s) + '</td>';
        }).join('') + '</tr>';
      }).join('');
      return h + '</tbody></table></div>';
    }
    return '<p>' + _inline(baris.join(' ')) + '</p>';
  }).join('');
}
