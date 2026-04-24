# 📘 Guide PHP Complet

---

## 📝 Chaînes de caractères (strings)

```php
<?php
$texte = "  Bonjour le Monde  ";

// Longueur / casse / nettoyage
echo strlen($texte);                        // 20 — longueur de la chaîne
echo strtolower($texte);                    // "  bonjour le monde  "
echo strtoupper($texte);                    // "  BONJOUR LE MONDE  "
echo trim($texte);                          // "Bonjour le Monde" — supprime espaces début/fin
echo ltrim($texte);                         // supprime espaces à gauche seulement
echo rtrim($texte);                         // supprime espaces à droite seulement

// Recherche / remplacement
echo str_replace("Monde", "PHP", $texte);   // "  Bonjour le PHP  "
echo str_ireplace("monde", "PHP", $texte);  // idem, insensible à la casse
echo strpos($texte, "Monde");               // 11 — position de la première occurrence
echo strrpos($texte, "o");                  // position de la DERNIÈRE occurrence
echo stripos($texte, "monde");              // strpos insensible à la casse
echo substr($texte, 2, 7);                  // "Bonjour" — extraire une sous-chaîne
echo substr_count($texte, "o");             // nombre d'occurrences de "o" dans la chaîne
echo substr_replace($texte, "PHP", 2, 7);   // remplace une portion par un autre texte

// Vérification / contenu
echo str_contains($texte, "Monde");         // true si "Monde" est dans la chaîne
echo str_starts_with($texte, "  Bon");      // true si la chaîne commence par "  Bon"
echo str_ends_with($texte, "de  ");         // true si la chaîne se termine par "de  "

// Formatage / transformation
echo ucfirst("bonjour");                    // "Bonjour" — majuscule à la 1ère lettre
echo lcfirst("BONJOUR");                    // "bONJOUR" — minuscule à la 1ère lettre
echo ucwords($texte);                       // "  Bonjour Le Monde  " — 1ère lettre maj par mot
echo str_repeat("ab", 3);                   // "ababab" — répète n fois
echo str_pad("5", 3, "0", STR_PAD_LEFT);    // "005" — complète avec un caractère
echo str_word_count("Bonjour monde");       // 2 — compte les mots
echo wordwrap($texte, 10, "\n");            // coupe le texte à N caractères par ligne
echo nl2br("ligne1\nligne2");               // insère <br> avant chaque \n
echo chunk_split("ABCDEF", 2, "-");         // "AB-CD-EF-" — divise en morceaux

// Découpage / assemblage
echo explode(" ", "a b c");                 // ["a","b","c"] — coupe par délimiteur
echo implode("-", ["a","b"]);               // "a-b" — joint les éléments
echo str_split("Hello", 2);                 // ["He","ll","o"] — convertit en tableau
echo strrev("Bonjour");                     // "ruojnoB" — inverse la chaîne
echo strtr("Hilla", "ia", "eo");            // "Hello" — traduit des caractères

// Encodage / nettoyage
echo htmlspecialchars("<b>test</b>");           // "&lt;b&gt;test&lt;/b&gt;" — sécurise XSS
echo htmlspecialchars_decode("&lt;b&gt;");      // "<b>" — décode les entités HTML
echo htmlentities("é à ü");                     // convertit TOUS les caractères spéciaux en entités
echo strip_tags("<b>texte</b>");                // "texte" — supprime toutes les balises HTML
echo addslashes("L'ami");                       // "L\'ami" — échappe les quotes
echo stripslashes("L\'ami");                    // "L'ami" — supprime les backslashes
echo base64_encode("Bonjour");                  // "Qm9uam91cg==" — encode en base64
echo base64_decode("Qm9uam91cg==");             // "Bonjour" — décode le base64
echo urlencode("Bonjour monde!");               // "Bonjour+monde%21" — encode pour URL
echo urldecode("Bonjour+monde%21");             // "Bonjour monde!" — décode une URL
echo md5("Bonjour");                            // hash MD5 (32 chars) — non sécurisé pour mdp
echo sha1("Bonjour");                           // hash SHA1 (40 chars)
echo hash("sha256", "Bonjour");                 // hash SHA256 (64 chars)

// Comparaison
echo strcmp("abc", "abd");                      // <0 si abc < abd, 0 si égaux, >0 si supérieur
echo strcasecmp("ABC", "abc");                  // 0 — comparaison insensible à la casse
echo similar_text("Bonjour", "Bonsoir", $pct);  // similarité entre 2 chaînes + % dans $pct
echo levenshtein("chat", "chats");              // 1 — distance de Levenshtein entre 2 mots
echo soundex("Robert");                         // "R163" — phonème anglais
echo metaphone("Philippe");                     // représentation phonétique anglaise

// Regex
echo preg_match("/^\d+$/", "123");              // 1 — vérifie si la chaîne est entièrement numérique
echo preg_match_all("/\d+/", "a1b22c3", $m);    // trouve toutes les occurrences
echo preg_replace("/\d/", "X", "a1b2");         // "aXbX" — remplace via regex
echo preg_split("/[\s,]+/", "a, b  c");         // ["a","b","c"] — découpe via regex

// Formatage de texte
echo sprintf("Bonjour %s, tu as %d ans", "Alice", 25); // "Bonjour Alice, tu as 25 ans"
echo printf("Prix: %.2f€", 9.5);               // affiche "Prix: 9.50€"
echo number_format(1234567.891, 2, ',', ' ');  // "1 234 567,89"
?>
```

---

## 🔢 Nombres (math)

```php
<?php
// Arrondi
echo abs(-5);           // 5 — valeur absolue
echo round(4.6);        // 5 — arrondi au plus proche
echo ceil(4.1);         // 5 — arrondi vers le haut
echo floor(4.9);        // 4 — arrondi vers le bas

// Min / Max / Puissance
echo max(1, 5, 3);      // 5 — valeur maximale
echo min(1, 5, 3);      // 1 — valeur minimale
echo pow(2, 8);         // 256 — puissance (2^8)
echo sqrt(16);          // 4 — racine carrée

// Trigonométrie
echo pi();              // 3.14159... — valeur de π
echo M_PI;              // 3.14159... — constante π
echo sin(M_PI / 2);     // 1.0 — sinus (angle en radians)
echo cos(0);            // 1.0 — cosinus
echo tan(M_PI / 4);     // 1.0 — tangente
echo asin(1);           // π/2 — arc sinus
echo acos(1);           // 0 — arc cosinus
echo atan(1);           // π/4 — arc tangente
echo atan2(1, 1);       // π/4 — arc tangente de y/x
echo deg2rad(180);      // π — convertit degrés en radians
echo rad2deg(M_PI);     // 180 — convertit radians en degrés

// Logarithme / exponentielle
echo log(M_E);          // 1 — logarithme naturel (base e)
echo log(100, 10);      // 2 — logarithme base 10
echo log10(1000);       // 3 — log décimal (log base 10)
echo log2(8);           // 3 — log binaire (log base 2)
echo exp(1);            // e (≈2.718) — e exposant n

// Aléatoire
echo rand(1, 100);              // entier aléatoire entre 1 et 100
echo mt_rand(1, 100);           // meilleure version de rand() (Mersenne Twister)
echo random_int(1, 100);        // entier cryptographiquement sécurisé
echo random_bytes(16);          // 16 octets aléatoires sécurisés

// Vérification de type numérique
echo is_numeric("42.5");        // true — vérifie si la valeur est numérique
echo is_int(42);                // true — entier ?
echo is_float(3.14);            // true — flottant ?
echo is_nan(sqrt(-1));          // true — Not a Number ?
echo is_finite(1e308);          // true — nombre fini ?
echo is_infinite(INF);          // true — nombre infini ?

// Conversion de base
echo base_convert("ff", 16, 10); // "255" — convertit entre bases
echo bindec("1010");             // 10 — binaire → décimal
echo decbin(10);                 // "1010" — décimal → binaire
echo octdec("17");               // 15 — octal → décimal
echo decoct(15);                 // "17" — décimal → octal
echo hexdec("ff");               // 255 — hexadécimal → décimal
echo dechex(255);                // "ff" — décimal → hexadécimal

// Divers
echo intdiv(7, 2);              // 3 — division entière
echo fmod(7.5, 2.5);            // 2.5 — modulo pour flottants
echo hypot(3, 4);               // 5 — hypoténuse (√(a²+b²))
echo fdiv(1, 0);                // INF — division sans erreur (PHP 8+)
echo PHP_INT_MAX;               // 9223372036854775807 — entier max
echo PHP_INT_MIN;               // −9223372036854775808 — entier min
echo PHP_FLOAT_MAX;             // 1.7976931348623E+308 — float max
echo PHP_FLOAT_EPSILON;         // 2.2204460492503E-16 — plus petit float > 0
?>
```

---

## 🗂️ Tableaux (arrays)

```php
<?php
$tab = [3, 1, 4, 1, 5, 9];

// Taille / existence
count($tab);                            // 6 — nombre d'éléments
sizeof($tab);                           // alias de count()
in_array(5, $tab, true);                // true si 5 est dans le tableau, et un troisieme params pour forcer le retour en boolean ou (bool)in_array($x, $a)

array_key_exists("nom", $tab);          // true si la clé "nom" existe
array_search(5, $tab);                  // retourne l'index de 5

// Ajout / suppression
array_push($tab, 10);                   // ajoute 10 à la fin
array_pop($tab);                        // supprime et retourne le dernier élément
array_shift($tab);                      // supprime et retourne le premier élément
array_unshift($tab, 0);                 // ajoute 0 au début du tableau
$tab[] = 10;                            // ajoute 10 à la fin (syntaxe courte)
unset($tab[2]);                         // supprime l'élément à l'index 2
array_splice($tab, 1, 2, [99]);         // remplace 2 éléments à partir de l'index 1 par 99

// Tri
sort($tab);                             // trie croissant (réindexe)
rsort($tab);                            // trie décroissant (réindexe)
asort($tab);                            // trie croissant par valeur (garde les clés)
arsort($tab);                           // trie décroissant par valeur (garde les clés)
ksort($tab);                            // trie croissant par clé
krsort($tab);                           // trie décroissant par clé
usort($tab, fn($a, $b) => $a <=> $b);  // tri personnalisé par valeur
uasort($tab, fn($a, $b) => $a <=> $b); // tri personnalisé par valeur (garde clés)
uksort($tab, fn($a, $b) => $a <=> $b); // tri personnalisé par clé
natsort($tab);                          // tri naturel ("10" vient après "9")
natcasesort($tab);                      // tri naturel insensible à la casse
shuffle($tab);                          // mélange aléatoirement les éléments

// Transformation
array_map(fn($x) => $x * 2, $tab);         // applique une fonction à chaque élément
array_filter($tab, fn($x) => $x > 3);      // filtre les éléments
array_reduce($tab, fn($carry, $item) => $carry + $item, 0); // accumulation (ex: somme)
array_walk($tab, fn(&$val, $key) => $val *= 2); // modifie chaque élément en place
array_reverse($tab);                        // inverse l'ordre des éléments
array_flip($tab);                           // échange clés et valeurs
array_unique($tab);                         // supprime les doublons
array_fill(0, 5, "X");                      // ["X","X","X","X","X"] — remplit un tableau
array_fill_keys(["a","b"], 0);              // ["a"=>0, "b"=>0] — remplit avec des clés
array_pad($tab, 10, 0);                     // ajoute des 0 jusqu'à 10 éléments

// Extraction
array_slice($tab, 1, 3);                    // extrait 3 éléments à partir de l'index 1
array_chunk($tab, 2);                       // [[3,1],[4,1],[5,9]] — divise en morceaux de 2
array_column($users, "nom");                // extrait la colonne "nom" d'un tableau 2D
array_keys($tab);                           // retourne toutes les clés
array_values($tab);                         // retourne toutes les valeurs (réindexe)
array_rand($tab, 2);                        // retourne 2 clés aléatoires

// Fusion / combinaison
array_merge($tab, [7, 8]);                  // fusionne deux tableaux
array_merge_recursive($a, $b);              // fusion récursive (combine les clés dupliquées)
array_combine(["a","b"], [1, 2]);           // ["a"=>1,"b"=>2] — tableau clé+valeur

// Comparaison de tableaux
array_diff($a, $b);                         // valeurs dans $a mais pas dans $b
array_diff_key($a, $b);                     // clés dans $a mais pas dans $b
array_intersect($a, $b);                    // valeurs présentes dans $a ET $b
array_intersect_key($a, $b);               // clés présentes dans $a ET $b

// Calculs
array_sum($tab);                            // 23 — somme de tous les éléments
array_product([2, 3, 4]);                   // 24 — produit de tous les éléments

// Conversion / export
compact("nom", "age");                      // crée un tableau à partir de variables existantes
extract($tab);                              // crée des variables à partir d'un tableau
list($a, $b) = [1, 2];                     // $a=1, $b=2 — déstructuration
range(1, 10);                               // [1,2,3,...,10] — génère une plage de nombres
range("a", "e");                            // ["a","b","c","d","e"]
implode(",", $tab);                         // "3,1,4,1,5,9" — joint en chaîne
json_encode($tab);                          // "[3,1,4,1,5,9]" — tableau → JSON
serialize($tab);                            // sérialise pour stockage
unserialize($str);                          // désérialise → tableau d'origine

// Itération avancée (pointeur interne)
current($tab);  // élément courant
next($tab);     // avance le pointeur interne
prev($tab);     // recule le pointeur interne
reset($tab);    // remet le pointeur au début
end($tab);      // place le pointeur à la fin
key($tab);      // retourne la clé de l'élément courant
each($tab);     // retourne la paire clé/valeur courante et avance

?>
```

---

## 📅 Dates

```php
<?php
echo date("d/m/Y");           // 30/03/2026
echo date("H:i:s");           // heure actuelle
echo date("l");               // Monday
echo time();                  // timestamp Unix actuel
echo date("d/m/Y", mktime(0,0,0,12,25,2026)); // 25/12/2026
echo strtotime("next Monday"); // timestamp du prochain lundi

// Avec DateTime (moderne)
$date = new DateTime();
echo $date->format("d/m/Y H:i");

$date->modify("+7 days");
echo $date->format("d/m/Y"); // dans 7 jours
?>
```

---

## 📂 Fichiers

```php
<?php
// Lire un fichier
$contenu = file_get_contents("fichier.txt");

// Écrire dans un fichier
file_put_contents("fichier.txt", "Bonjour !");

// Vérifications
file_exists("fichier.txt");  // true/false
is_file("fichier.txt");      // c'est un fichier ?
is_dir("mondossier");        // c'est un dossier ?
filesize("fichier.txt");     // taille en octets

// Lire ligne par ligne
$lignes = file("fichier.txt");
foreach ($lignes as $ligne) {
    echo $ligne;
}

// Gestion
unlink("fichier.txt");              // supprime un fichier
rmdir("mondossier");                // supprime un dossier vide
mkdir("nouveau_dossier");           // crée un dossier
rename("ancien.txt", "nouveau.txt"); // renomme ou déplace
copy("source.txt", "dest.txt");     // copie un fichier
?>
```

---

## 🔐 Sécurité & mots de passe

```php
<?php
// Hacher un mot de passe (à toujours faire avant de stocker)
$hash = password_hash("monMotDePasse", PASSWORD_BCRYPT);

// Vérifier un mot de passe
password_verify("monMotDePasse", $hash); // true ou false

// Sécuriser les entrées utilisateur
$input = htmlspecialchars($_POST["nom"]); // empêche les attaques XSS
$input = strip_tags($_POST["nom"]);       // supprime les balises HTML

// Générer un token aléatoire sécurisé
$token = bin2hex(random_bytes(32));
?>
```

---

## 🌐 Sessions & Cookies

```php
<?php
session_start(); // toujours en début de fichier

// Sessions
$_SESSION["user"] = "Alice";
echo $_SESSION["user"];
unset($_SESSION["user"]);    // supprime une session
session_destroy();           // détruit toute la session

// Cookies
setcookie("theme", "dark", time() + 3600); // expire dans 1h
echo $_COOKIE["theme"];
setcookie("theme", "", time() - 1);        // supprime le cookie
?>
```

---

## 🛠️ Utilitaires divers

```php
<?php
var_dump($variable);      // affiche type + valeur (debug)
print_r($tableau);        // affiche un tableau lisiblement
isset($var);              // la variable existe et n'est pas null ?
empty($var);              // la variable est vide ?
is_string($var);          // c'est une string ?
is_int($var);             // c'est un entier ?
is_array($var);           // c'est un tableau ?
intval("42abc");          // 42 — convertit en entier
floatval("3.14xyz");      // 3.14 — convertit en float
json_encode($tableau);    // tableau → JSON
json_decode($json, true); // JSON → tableau
header("Location: /page.php"); // redirection
die("Message d'arrêt");   // stoppe le script
?>
```

---

## 🔁 Les conditions

```php
<?php
$age = 20;

if ($age >= 18) {
    echo "Tu es majeur.";
} elseif ($age >= 13) {
    echo "Tu es adolescent.";
} else {
    echo "Tu es mineur.";
}
?>
```

---

## 🔄 Les boucles

```php
<?php
// Boucle for
for ($i = 0; $i < 5; $i++) {
    echo "Tour numéro $i";
}

// Boucle while
$compteur = 0;
while ($compteur < 3) {
    echo "Compteur : $compteur";
    $compteur++;
}

// Boucle do...while (exécute au moins 1 fois)
$i = 0;
do {
    echo $i;
    $i++;
} while ($i < 3);

// Boucle foreach (pour les tableaux)
$fruits = ["pomme", "banane", "mangue"];
foreach ($fruits as $fruit) {
    echo $fruit;
}

// Tableau multidimensionnel
$car = array(
    "brand" => ["Ford", "Salut", "Bonjour le monde !"],
    1       => "Mustang",
    "year"  => 1964
);
echo $car["brand"][1]; // Salut
?>
```

---

## 🗂️ Les tableaux (arrays)

```php
<?php
// Tableau simple
$couleurs = ["rouge", "vert", "bleu"];
echo $couleurs[0]; // rouge

// Tableau associatif (clé => valeur)
$personne = [
    "nom"   => "Alice",
    "age"   => 25,
    "ville" => "Paris"
];
echo $personne["nom"]; // Alice
?>
```

---

## ⚙️ Les fonctions

```php
<?php
function saluer($prenom) {
    return "Bonjour, $prenom !";
}

$message = saluer("Bob");
echo $message; // Bonjour, Bob !
?>
```

---

## 📋 Les formulaires (HTML + PHP)

```html
<!-- formulaire.html -->
<form action="traitement.php" method="POST">
    <input type="text" name="prenom" placeholder="Ton prénom">
    <button type="submit">Envoyer</button>
</form>
```

```php
<?php
// traitement.php
$prenom = $_POST["prenom"];
echo "Bienvenue, $prenom !";
?>
```

---

## 🗃️ Connexion à une base de données (MySQL)

```php
<?php
$conn = new mysqli("localhost", "root", "", "ma_base");

if ($conn->connect_error) {
    die("Connexion échouée : " . $conn->connect_error);
}

$result = $conn->query("SELECT * FROM utilisateurs");

while ($row = $result->fetch_assoc()) {
    echo $row["nom"];
}

$conn->close();
?>
```
