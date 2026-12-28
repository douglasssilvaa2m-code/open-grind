"""Aplica nome, ícone, cores e textos do Nimbo no app de login com Google."""

from pathlib import Path


def trocar(path, antes, depois):
    p = Path(path)
    s = p.read_text()
    assert antes in s, f"{path}: não encontrei {antes!r}"
    p.write_text(s.replace(antes, depois))


res = "app/src/main/res/"
trocar(res + "values/strings.xml", ">Open Grind Google OAuth<", ">Nimbo Google<")
trocar(res + "values/ic_launcher_background.xml", "#000000", "#2B2A28")

nuvem = "M38,69C31,69 26,64 26,58C26,52 30,48 36,47C38,38 45,34 54,34C63,34 70,40 71,48C77,48 82,53 82,58.5C82,64 77,69 71,69Z"
# Fechadura vazada no meio da nuvem, para diferenciar do app principal.
nuvem += "M54,44a7,7 0 0,1 3.5,13L59,65L49,65L50.5,57a7,7 0 0,1 3.5,-13Z"
for nome, cor in (("foreground", "#FBE3CF"), ("monochrome", "#FFFFFF")):
    Path(f"{res}drawable/ic_launcher_{nome}.xml").write_text(f"""<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path android:fillColor="{cor}" android:fillType="evenOdd" android:pathData="{nuvem}" />
</vector>
""")

ui = "extension/shared/oauth-ui.js"
for antes, depois in (
    ('"Try again"', '"Tentar de novo"'),
    ('"Signing in with Google..."', '"Entrando com o Google..."'),
    ('"No token here"', '"Nenhum token aqui"'),
    ('"Run the sign-in again."', '"Faça o login novamente."'),
    ('"Copy token"', '"Copiar token"'),
    ('"Paste it into "', '"Cole no "'),
    ('"Open Grind"', '"Nimbo"'),
    ('". Don\'t share it publicly. The token expires in about an hour."', '". Não compartilhe. O token expira em cerca de uma hora."'),
    ('"Copied"', '"Copiado"'),
    ('"Full token copied to your clipboard."', '"Token copiado."'),
    ('"Couldn\'t reach the clipboard. Tap the token, then copy it."', '"Não foi possível copiar. Toque no token e copie."'),
    ('"Your Google sign-in token"', '"Seu token de login do Google"'),
):
    trocar(ui, antes, depois)

trocar("extension/shared/start.html", "<title>Sign in with Google</title>", "<title>Entrar com o Google</title>")
trocar("extension/shared/token.html", "<title>Google OAuth token</title>", "<title>Token do Google</title>")

with open("extension/shared/oauth-ui.css", "a") as css:
    css.write("\n.grindr-oauth-button,\n.grindr-oauth-token-copy {\n\tbackground: #e8834a;\n\tcolor: #1e1206;\n}\n")
