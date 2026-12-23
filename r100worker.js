/* A Plus SimRacing Lounge – Hintergrund-Arbeiter für den Race-100-Stint-Planer (App-Chat 23.12.2026, Auftrag Punkt 4e).
   Mit Spar-Modus oder Gewicht braucht die Empfehlung Sekunden; hier läuft sie neben der App, die derweil bedienbar bleibt.
   Die App schickt einmal den Quelltext ihres Race-100-Moduls (gleiche Fassung wie die Seite) und danach je Auftrag die Planer-Werte. */
'use strict';
var R100 = null;
var docStub = { addEventListener: function () {}, removeEventListener: function () {}, querySelector: function () { return null; }, querySelectorAll: function () { return []; },
  getElementById: function () { return null; }, visibilityState: 'visible', activeElement: null, body: null };
var lsStub = { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} };
self.onmessage = function (ev) {
  var d = ev.data || {};
  if (d.src) {
    try { R100 = new Function('window', 'document', 'localStorage', d.src + '\n;return R100;')(self, docStub, lsStub); self.postMessage({ bereit: !!(R100 && R100.rechnen) }); }
    catch (x) { R100 = null; self.postMessage({ bereit: false, err: String(x && x.message || x) }); }
    return;
  }
  var r = null, err = '';
  try { if (!R100 || !R100.rechnen) err = 'Modul fehlt'; else r = R100.rechnen(d.P); } catch (x) { err = String(x && x.message || x); }
  self.postMessage({ nr: d.nr, res: r, err: err });
};
