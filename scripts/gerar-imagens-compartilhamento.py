"""Gera as imagens de prévia (WhatsApp, Facebook etc.) a partir das ilustrações dos golpes.

As ilustrações em public/images/golpes/ são 2,5:1 (1800x720). As redes sociais
esperam 1,91:1 (1200x630), então cortamos as bordas laterais (o conteúdo fica no
centro) e salvamos em public/images/og/<id>.jpg, abaixo de 300 KB.

Uso: python3 scripts/gerar-imagens-compartilhamento.py   (precisa de Pillow)
Rode de novo sempre que adicionar ou trocar a ilustração de um golpe.
"""
from pathlib import Path
from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "public/images/golpes"
DESTINO = RAIZ / "public/images/og"
W, H = 1200, 630

DESTINO.mkdir(parents=True, exist_ok=True)
for arq in sorted(ORIGEM.glob("*.jpg")):
    img = Image.open(arq).convert("RGB")
    escala = max(W / img.width, H / img.height)
    img = img.resize((round(img.width * escala), round(img.height * escala)), Image.LANCZOS)
    x = (img.width - W) // 2
    y = (img.height - H) // 2
    img = img.crop((x, y, x + W, y + H))
    saida = DESTINO / arq.name
    for q in (85, 78, 70, 60):
        img.save(saida, "JPEG", quality=q, optimize=True, progressive=True)
        if saida.stat().st_size < 300_000:
            break
    print(f"{saida.relative_to(RAIZ)}  {saida.stat().st_size // 1024} KB")
