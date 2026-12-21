export function* uniqueInPlaceStep(arr) {
  // Étape initiale
  yield { type: "start", arr: [...arr] };

  let cur = arr.length;

  while (--cur) {
    yield { type: "info", message: `cur = ${cur}, valeur = ${arr[cur]}` };

    for (let i = 0; i < cur; i++) {
      yield {
        type: "compare",
        i,
        j: cur,
        arr: [...arr],
        message: `Comparaison arr[${i}] (${arr[i]}) avec arr[${cur}] (${arr[cur]})`,
      };

      if (arr[i] === arr[cur]) {
        yield {
          type: "delete",
          i,
          j: cur,
          arr: [...arr],
          message: `Doublon trouvé : ${arr[cur]} → suppression`,
        };

        arr.splice(cur, 1);

        yield {
          type: "afterDelete",
          i,
          arr: [...arr],
        };

        break;
      }
    }
  }

  yield { type: "end", arr: [...arr], message: "Fin de l'algorithme" };
}
