import os
import json
from openai import OpenAI
from github import Github, Auth

# Utilisation automatique du token GitHub en ligne (aucune clé payante)
GITHUB_TOKEN = os.environ["GITHUB_TOKEN"]

# 1. Connexion à GitHub Models (IA gratuite hébergée sur GitHub)
client_ia = OpenAI(
    base_url="https://azure.com",
    api_key=GITHUB_TOKEN,
)

# 2. Connexion à ton compte GitHub en ligne
g = Github(auth=Auth.Token(GITHUB_TOKEN))

def lister_depots():
    return [repo.full_name for repo in g.get_user().get_repos()]

def modifier_fichier_en_ligne(nom_depot: str, chemin: str, contenu: str, message: str):
    repo = g.get_repo(nom_depot)
    try:
        fichier = repo.get_contents(chemin)
        repo.update_file(chemin, message, contenu, fichier.sha)
        return f"Fichier {chemin} mis à jour en ligne."
    except Exception:
        repo.create_file(chemin, message, contenu)
        return f"Fichier {chemin} créé en ligne."

def creer_issue_en_ligne(nom_depot: str, titre: str, corps: str):
    repo = g.get_repo(nom_depot)
    issue = repo.create_issue(title=titre, body=corps)
    return f"Issue créée : {issue.html_url}"

# Définition des outils pour l'IA GitHub
outils = [
    {
        "type": "function",
        "function": {
            "name": "modifier_fichier_en_ligne",
            "description": "Crée ou modifie un fichier directement sur GitHub en ligne",
            "parameters": {
                "type": "object",
                "properties": {
                    "nom_depot": {"type": "string"},
                    "chemin": {"type": "string"},
                    "contenu": {"type": "string"},
                    "message": {"type": "string"},
                },
                "required": ["nom_depot", "chemin", "contenu", "message"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "creer_issue_en_ligne",
            "description": "Crée une issue sur un dépôt GitHub en ligne",
            "parameters": {
                "type": "object",
                "properties": {
                    "nom_depot": {"type": "string"},
                    "titre": {"type": "string"},
                    "corps": {"type": "string"},
                },
                "required": ["nom_depot", "titre", "corps"],
            },
        },
    },
]

# Récupère l'ordre envoyé depuis l'interface GitHub Actions
ordre = os.environ.get("ORDRE_UTILISATEUR", "Liste mes dépôts")

reponse = client_ia.chat.completions.create(
    model="gpt-4o-mini",  # Modèle gratuit sur GitHub Models
    messages=[
        {"role": "system", "content": "Tu es un agent qui gère les dépôts GitHub en ligne."},
        {"role": "user", "content": ordre},
    ],
    tools=outils,
)

msg = reponse.choices[0].message
if msg.tool_calls:
    for appel in msg.tool_calls:
        args = json.loads(appel.function.arguments)
        if appel.function.name == "modifier_fichier_en_ligne":
            print(modifier_fichier_en_ligne(**args))
        elif appel.function.name == "creer_issue_en_ligne":
            print(creer_issue_en_ligne(**args))
else:
    print(msg.content)
