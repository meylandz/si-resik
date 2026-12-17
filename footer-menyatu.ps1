$ErrorActionPreference = 'Stop'
$p = Join-Path (Get-Location).Path 'src/components/SiteFooter.css'
if (!(Test-Path $p)) { throw 'Jalankan pasang-footer.ps1 dulu, dari folder C:\si-resik' }
$c = [IO.File]::ReadAllText($p) -replace '(?s)/\* === MENYATU .*$', ''
$c = $c.TrimEnd() + @'

/* === MENYATU + TOMBOL NAVIGASI === */
.sf { padding-top: 110px; background: linear-gradient(180deg, rgba(67,77,30,0) 0, rgba(67,77,30,.6) 60px, #434d1e 110px, #2d3413 100%); }
.sf-box { background: transparent; }
.sf-art { mix-blend-mode: lighten; filter: brightness(.9) contrast(1.4); }
.sf-bl { clip-path: polygon(0 0, 32% 0, 32% 62%, 100% 62%, 100% 100%, 0 100%); }
.sf-br { clip-path: polygon(68% 0, 100% 0, 100% 100%, 0 100%, 0 62%, 68% 62%); }
.sf ul:has(a) { list-style: none; padding: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
.sf ul a {
  display: inline-flex; align-items: center; justify-content: center;
  width: 210px; height: 48px;
  background: url('../assets/btn-javanese-gold.png') center / 100% 100% no-repeat;
  color: #fff6df; font-weight: 600; line-height: 1;
  transition: transform .2s ease, filter .2s ease;
}
.sf ul a:hover, .sf ul a:focus-visible { color: #fff6df; transform: translateY(-2px); filter: brightness(1.18); }

'@
[IO.File]::WriteAllText($p, $c, (New-Object System.Text.UTF8Encoding($false)))
Write-Host 'Selesai: footer sudah menyatu dan navigasi jadi tombol.' -ForegroundColor Green
