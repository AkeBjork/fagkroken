---
tittel: Gi menyen stil
niva: middels
rekkefolge: 2
---

En side har en meny med lenker, og det er også lenker i teksten.

a) Gi bare lenkene i menyen hvit tekst og ingen understrek. Menyen har mørkeblå bakgrunn.

b) Lenkene i menyen skal få understrek når musen er over dem.

c) Lag et tydelig fokus for alle lenker på siden.

d) Hvorfor bør lenkene i teksten beholde understreken?

## Hint

Bruk `#meny a` for lenkene i menyen. Fokus kan vises med `outline`.

## Løsning

```css
/* Meny */
#meny {
    background-color: #1d2f5f;
}

#meny a {
    color: white;
    text-decoration: none;
}

#meny a:hover {
    text-decoration: underline;
}

/* Synlig fokus for tastaturbrukere */
a:focus-visible {
    outline: 3px solid #b45309;
    outline-offset: 2px;
}
```

Uten understrek er det bare fargen som skiller lenken fra teksten. Ikke alle ser den forskjellen.
