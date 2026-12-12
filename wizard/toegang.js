/*
 * De accounts van de wizard op de site. Een drempel, geen beveiliging: deze repo is openbaar, dus
 * dit bestand en de wizard zelf zijn voor iedereen te lezen. Daarom staat hier per account alleen
 * een gezouten hash van het wachtwoord (PBKDF2 met SHA-256), en als naam een code, nooit een naam of
 * een mailadres.
 *
 * Beheer met node ci/wizard-toegang.mjs. Zonder accounts vraagt de wizard niet om in te loggen. Zie
 * README.md, Inloggen.
 */
window.WIZARD_TOEGANG = {
  "versie": 1,
  "iteraties": 100000,
  "accounts": [
    { "naam": "jorik-01", "actief": true, "zout": "CwR3THTvKO5PQEyptoNCEw==", "hash": "xDb0cN1ZxMcAjWOzQmb3iAHzAfZ0euGk/uyMxbjSIOo=" },
    { "naam": "dag-2", "actief": true, "zout": "YdPU728HYZ/xpDlk1dr9Kg==", "hash": "6IO+1uvUW21p5fZk0B3H31YlPRHDdp5fBevAzC5+G9s=" },
    { "naam": "dag-1", "actief": true, "zout": "Ie7lEaKBShEgdTwvl3JWNA==", "hash": "XpNM1arYmPVuAVgdNJAnos5bZdg5AJ6ZCGed1hoFd7A=" }
  ]
};
