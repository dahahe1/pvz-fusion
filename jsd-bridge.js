/*
 * jsDelivr bridge.
 *
 * jsDelivr serves a GitHub repo only while one commit holds at most 50 MB, and
 * only files under 20 MB. jsd_mirror.py therefore spreads a game over several
 * orphan commits ("shards") and splits big files into numbered pieces. This
 * script runs first on every page of the game and maps each request for a
 * file of the original folder layout to the shard that really holds it:
 * fetch, XMLHttpRequest, media/script/image src, workers and page navigation.
 *
 * The page is loaded with <base href> pointing at the home shard, so every
 * relative URL of the game resolves to <prefix>@<home>/<path>. A path that
 * the manifest lists elsewhere is sent there; a split file is downloaded
 * piece by piece and handed over as one stream.
 */
(function () {
  'use strict';
  if (window.__jsdBridge) return;

  var M = {"refs":[null,"1152e1ac6a32e1d67ff359e59cdb89dc919c5d86","a53b7a3df52d67ef784f78503fb1418be856a704","61ab0562c33c0a13dee8a2422b445e22f79ef6d2","5aebc8457806c0ade1deba1e776d4793a3bc031c","6e2267d30b391997f27918cd0362513747947a16","772af90a02879c0fbc274ea7b94f254045281605","52e0db8f25575de6e6c90c4dfc4d948708e92a63","b963deebc884b6406521738a0f44806c4bbf69d0","a98a9042c2857a6bfad17f29b73d0722a71d8ad4","2e7eea60c6011b4997875e209427c891a0e4592c","910df3cf7d51501f91c86dd5d5e2400012546b50","baf4c4f0eed900dd26fe43d1eb4e2b3d72909023","9cc0fcfcd1d9f062d92985abe71960e511a25ab4","37249b07b76f311409bf8435f13ce5cf750f77ca","1905c29a977d52a338fabfce02a46d0d11878753","256a8f5815c7529c6b3c1a5babfae361132480ad","1cea081142637e11a2239874752d58e07f042e7e","c9df62869a7a48bc37001f51b5d8d4e506d83c97","91214d69f4a43437190321920c050c6f091985cb","3610af7e68f9c4c0957851da2a04b4f9a3675cbf","9a625e5719f8c7ca3026d91bc06a7b2fe8541869","c7317e3e697a5170b8be986d7973497fc36f4af3","c38c6f6a8faf5a1d9dd7df2dc5cefc4e75c9a2cf","f5e0e30e6b280ae463e59a3fc9ac541876b849d4","951c1a43bd6529c4fb57887ba015355a04cd4fd3","88318794570c01d9653889430f4695cbabdeac90","dec4abd34de1925ae03fffdab9b2c183df862181","a0dccd95c4bf75a7ff0c2514b317c216bc8cd59a","be352136b8b4522bc614834ee8aa9e7c17544e8e"],"files":{"data/10":1,"data/11":1,"data/13":1,"data/14":[[1,"data/14~00",9961472],[1,"data/14~01",9961472]],"data/14.1":[[1,"data/14.1~00",9961472],[1,"data/14.1~01",9961472]],"data/14.2":2,"data/15":1,"data/16":1,"data/17":1,"data/20":[[2,"data/20~00",9831188],[2,"data/20~01",9831187]],"data/20.1":3,"data/3":1,"data/4":1,"data/5":[[2,"data/5~00",9760483],[3,"data/5~01",9760482]],"data/5.1":[[3,"data/5.1~00",9748908],[4,"data/5.1~01",9748908]],"data/5.10":[[4,"data/5.10~00",9849839],[4,"data/5.10~01",9849839]],"data/5.11":[[4,"data/5.11~00",9797014],[5,"data/5.11~01",9797013]],"data/5.12":[[5,"data/5.12~00",9564367],[5,"data/5.12~01",9564366]],"data/5.13":[[5,"data/5.13~00",9799620],[6,"data/5.13~01",9799620]],"data/5.14":6,"data/5.15":[[6,"data/5.15~00",9716975],[7,"data/5.15~01",9716974]],"data/5.16":[[7,"data/5.16~00",9907794],[7,"data/5.16~01",9907794]],"data/5.17":[[7,"data/5.17~00",9835755],[8,"data/5.17~01",9835755]],"data/5.18":[[8,"data/5.18~00",9744177],[8,"data/5.18~01",9744176]],"data/5.19":2,"data/5.2":9,"data/5.3":[[8,"data/5.3~00",9961472],[9,"data/5.3~01",9961472]],"data/5.4":[[9,"data/5.4~00",9961472],[10,"data/5.4~01",9961472]],"data/5.5":[[10,"data/5.5~00",9961472],[10,"data/5.5~01",9961472]],"data/5.6":[[10,"data/5.6~00",9961472],[11,"data/5.6~01",9961472]],"data/5.7":[[11,"data/5.7~00",9961472],[11,"data/5.7~01",9961472]],"data/5.8":[[11,"data/5.8~00",9961472],[12,"data/5.8~01",9961472]],"data/5.9":[[12,"data/5.9~00",9961472],[12,"data/5.9~01",9961472]],"data/6":3,"data/7":1,"data/8":1,"data/9":1,"data/index.txt":1,"favicon.ico":1,"game.js":0,"game.wasm.0":[[12,"game.wasm.0~00",9961472],[13,"game.wasm.0~01",9961472]],"game.wasm.1":[[13,"game.wasm.1~00",9961472],[13,"game.wasm.1~01",9961472]],"game.wasm.10":[[13,"game.wasm.10~00",9961472],[14,"game.wasm.10~01",9961472]],"game.wasm.11":[[14,"game.wasm.11~00",9961472],[14,"game.wasm.11~01",9961472]],"game.wasm.12":[[14,"game.wasm.12~00",9961472],[15,"game.wasm.12~01",9961472]],"game.wasm.13":[[15,"game.wasm.13~00",9961472],[15,"game.wasm.13~01",9961472]],"game.wasm.14":[[15,"game.wasm.14~00",9961472],[16,"game.wasm.14~01",9961472]],"game.wasm.15":[[16,"game.wasm.15~00",9961472],[16,"game.wasm.15~01",9961472]],"game.wasm.16":[[16,"game.wasm.16~00",9961472],[17,"game.wasm.16~01",9961472]],"game.wasm.17":[[17,"game.wasm.17~00",9961472],[17,"game.wasm.17~01",9961472]],"game.wasm.18":[[17,"game.wasm.18~00",9961472],[18,"game.wasm.18~01",9961472]],"game.wasm.19":[[18,"game.wasm.19~00",9961472],[18,"game.wasm.19~01",9961472]],"game.wasm.2":[[18,"game.wasm.2~00",9961472],[19,"game.wasm.2~01",9961472]],"game.wasm.20":[[19,"game.wasm.20~00",9961472],[19,"game.wasm.20~01",9961472]],"game.wasm.21":[[19,"game.wasm.21~00",9961472],[20,"game.wasm.21~01",9961472]],"game.wasm.22":[[20,"game.wasm.22~00",9961472],[20,"game.wasm.22~01",9961472]],"game.wasm.23":[[20,"game.wasm.23~00",9961472],[21,"game.wasm.23~01",9961472]],"game.wasm.24":[[21,"game.wasm.24~00",9961472],[21,"game.wasm.24~01",9961472]],"game.wasm.25":[[21,"game.wasm.25~00",9961472],[22,"game.wasm.25~01",9961472]],"game.wasm.26":[[22,"game.wasm.26~00",9961472],[22,"game.wasm.26~01",9961472]],"game.wasm.27":[[22,"game.wasm.27~00",9961472],[23,"game.wasm.27~01",9961472]],"game.wasm.28":[[23,"game.wasm.28~00",9961472],[23,"game.wasm.28~01",9961472]],"game.wasm.29":[[23,"game.wasm.29~00",9961472],[24,"game.wasm.29~01",9961472]],"game.wasm.3":[[24,"game.wasm.3~00",9961472],[24,"game.wasm.3~01",9961472]],"game.wasm.30":[[24,"game.wasm.30~00",9961472],[25,"game.wasm.30~01",9961472]],"game.wasm.31":[[25,"game.wasm.31~00",9961472],[25,"game.wasm.31~01",9961472]],"game.wasm.32":[[25,"game.wasm.32~00",9961472],[26,"game.wasm.32~01",9961472]],"game.wasm.33":1,"game.wasm.4":[[26,"game.wasm.4~00",9961472],[26,"game.wasm.4~01",9961472]],"game.wasm.5":[[26,"game.wasm.5~00",9961472],[27,"game.wasm.5~01",9961472]],"game.wasm.6":[[27,"game.wasm.6~00",9961472],[27,"game.wasm.6~01",9961472]],"game.wasm.7":[[27,"game.wasm.7~00",9961472],[28,"game.wasm.7~01",9961472]],"game.wasm.8":[[28,"game.wasm.8~00",9961472],[28,"game.wasm.8~01",9961472]],"game.wasm.9":[[28,"game.wasm.9~00",9961472],[29,"game.wasm.9~01",9961472]],"index.html":0,"symbols.txt":5},"gunzip":[]};

  var script = document.currentScript;
  var where = /^(.*?@)([^\/?#]+)\//.exec(script && script.src || '');
  if (!where) {
    console.error('[jsd] cannot tell which commit this page was loaded from');
    return;
  }
  var PREFIX = where[1];
  var HOME = where[2];
  // The page's own address (set by the host site). Code that resolves paths
  // against location.href or document.URL instead of <base> lands here.
  var ROOT = typeof window.__jsdRoot === 'string' ? window.__jsdRoot : null;
  // The page's folder inside the game, when the host could not put it in the
  // page's address (a site opened from a file cannot change it).
  var SUB = typeof window.__jsdSub === 'string' ? window.__jsdSub : '';
  var refs = M.refs.map(function (r) { return r || HOME; });
  var files = M.files;
  var gunzip = {};
  (M.gunzip || []).forEach(function (p) { gunzip[p] = true; });
  var own = Object.prototype.hasOwnProperty;
  var noop = function () {};

  function encodePath(p) {
    return p.split('/').map(encodeURIComponent).join('/');
  }

  function cdnUrl(shard, path) {
    return PREFIX + refs[shard] + '/' + encodePath(path);
  }

  function absolute(u) {
    try { return new URL(String(u), document.baseURI).href; } catch (e) { return null; }
  }

  // Path inside the game for a URL that points into this repo, else null.
  function gamePath(u) {
    var a = absolute(u);
    var p;
    if (!a) return null;
    if (a.indexOf(PREFIX) === 0) {
      var rest = a.slice(PREFIX.length);
      var slash = rest.indexOf('/');
      if (slash < 0) return null;
      p = rest.slice(slash + 1);
    } else if (ROOT && a.indexOf(ROOT) === 0) {
      p = SUB + a.slice(ROOT.length);
    } else {
      return null;
    }
    p = p.replace(/[?#].*$/, '');
    try { p = decodeURIComponent(p); } catch (e) {}
    if (p === '' || p.charAt(p.length - 1) === '/') p += 'index.html';
    return p;
  }

  function lookup(p) {
    return p !== null && own.call(files, p) ? files[p] : undefined;
  }

  // A single file in one shard that the browser can fetch as it is.
  function directUrl(p, e) {
    return typeof e === 'number' && !gunzip[p] ? cdnUrl(e, p) : null;
  }

  var TYPES = {
    wasm: 'application/wasm', js: 'text/javascript', mjs: 'text/javascript',
    json: 'application/json', html: 'text/html', css: 'text/css', txt: 'text/plain',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif',
    svg: 'image/svg+xml', ico: 'image/x-icon', mp4: 'video/mp4', webm: 'video/webm',
    ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav', ttf: 'font/ttf', otf: 'font/otf',
    woff: 'font/woff', woff2: 'font/woff2', zip: 'application/zip'
  };

  function typeOf(p) {
    var ext = (/\.([a-z0-9]+)$/i.exec(p) || [])[1];
    return (ext && TYPES[ext.toLowerCase()]) || 'application/octet-stream';
  }

  var nativeFetch = window.fetch.bind(window);

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // jsDelivr sometimes fails the first request for a file it has not cached yet.
  function fetchPiece(url, tries) {
    return nativeFetch(url, { credentials: 'omit' }).then(function (r) {
      if (!r.ok && r.status !== 404 && tries > 1) {
        return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      }
      if (!r.ok) throw new Error('[jsd] ' + url + ': HTTP ' + r.status);
      return r;
    }, function (err) {
      if (tries > 1) return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      throw err;
    });
  }

  function piecesOf(p, e) {
    return typeof e === 'number' ? [[e, p]] : e;
  }

  // One Response for a file spread over one or more pieces. The next piece
  // starts downloading while the current one is being read.
  function joined(p, e, method, onProgress) {
    var pieces = piecesOf(p, e);
    var total = 0;
    var known = true;
    pieces.forEach(function (x) { if (typeof x[2] === 'number') total += x[2]; else known = false; });
    var headers = { 'Content-Type': typeOf(gunzip[p] ? p.replace(/\.gz$/i, '') : p) };
    if (known && !gunzip[p]) headers['Content-Length'] = String(total);
    if (method === 'HEAD') {
      return Promise.resolve(new Response(null, { status: 200, headers: headers }));
    }
    function open(i) { return fetchPiece(cdnUrl(pieces[i][0], pieces[i][1]), 3); }
    var loaded = 0;
    return open(0).then(function (first) {
      var reader = first.body.getReader();
      var nextIndex = 1;
      var next = pieces.length > 1 ? open(1) : null;
      if (next) next.catch(noop);
      var body = new ReadableStream({
        pull: function (ctl) {
          return reader.read().then(function step(chunk) {
            if (!chunk.done) {
              loaded += chunk.value.byteLength;
              if (onProgress) onProgress(loaded, known ? total : 0);
              ctl.enqueue(chunk.value);
              return;
            }
            if (nextIndex >= pieces.length) { ctl.close(); return; }
            return next.then(function (r) {
              nextIndex++;
              next = nextIndex < pieces.length ? open(nextIndex) : null;
              if (next) next.catch(noop);
              reader = r.body.getReader();
              return reader.read().then(step);
            });
          });
        },
        cancel: function (why) { return reader.cancel(why).catch(noop); }
      });
      var stream = gunzip[p] ? body.pipeThrough(new DecompressionStream('gzip')) : body;
      return new Response(stream, { status: 200, statusText: 'OK', headers: headers });
    });
  }

  var blobCache = {};
  function blobUrl(p, e, onProgress) {
    if (!blobCache[p]) {
      blobCache[p] = joined(p, e, 'GET', onProgress)
        .then(function (r) { return r.blob(); })
        .then(function (b) { return URL.createObjectURL(b); });
      blobCache[p].catch(function () { delete blobCache[p]; });
    }
    return blobCache[p];
  }

  // "bytes=a-b" of a request, or null.
  function rangeOf(input, init) {
    var h = (init && init.headers) || (input && input.headers);
    if (!h) return null;
    var v = typeof h.get === 'function' ? h.get('Range') : (h.Range || h.range);
    var m = /^bytes=(\d+)-(\d*)$/.exec(String(v || '').trim());
    return m ? [Number(m[1]), m[2] ? Number(m[2]) : Infinity] : null;
  }

  // A byte range of a split file: only the pieces it covers, each with a Range
  // request of its own (a whole piece if the server ignores Range).
  function ranged(p, e, first, last) {
    var pieces = piecesOf(p, e);
    var total = 0;
    pieces.forEach(function (x) { total += x[2]; });
    last = Math.min(last, total - 1);
    if (first > last) {
      return Promise.resolve(new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } }));
    }
    var parts = [];
    var start = 0;
    pieces.forEach(function (x) {
      var end = start + x[2] - 1;
      if (end >= first && start <= last) {
        var a = Math.max(first, start) - start, b = Math.min(last, end) - start;
        var whole = a === 0 && b === x[2] - 1;
        parts.push((whole ? fetchPiece(cdnUrl(x[0], x[1]), 3)
          : nativeFetch(cdnUrl(x[0], x[1]), { credentials: 'omit', headers: { Range: 'bytes=' + a + '-' + b } }))
          .then(function (r) {
            if (r.status !== 206 && r.status !== 200) throw new Error('[jsd] ' + x[1] + ': HTTP ' + r.status);
            return r.arrayBuffer().then(function (buf) {
              return r.status === 206 ? new Uint8Array(buf) : new Uint8Array(buf, a, b - a + 1);
            });
          }));
      }
      start = end + 1;
    });
    return Promise.all(parts).then(function (chunks) {
      var out = new Uint8Array(last - first + 1);
      var at = 0;
      chunks.forEach(function (c) { out.set(c, at); at += c.length; });
      return new Response(out, { status: 206, headers: {
        'Content-Type': typeOf(p), 'Content-Length': String(out.length),
        'Content-Range': 'bytes ' + first + '-' + last + '/' + total } });
    });
  }

  /* ---- fetch ---- */
  window.fetch = function (input, init) {
    var isRequest = typeof Request !== 'undefined' && input instanceof Request;
    var url = isRequest ? input.url : String(input);
    var method = String((init && init.method) || (isRequest && input.method) || 'GET').toUpperCase();
    var p = method === 'GET' || method === 'HEAD' ? gamePath(url) : null;
    var e = lookup(p);
    if (e === undefined) return nativeFetch(input, init);
    var range = method === 'GET' && typeof e !== 'number' && !gunzip[p] ? rangeOf(input, init) : null;
    if (range) return ranged(p, e, range[0], range[1]);
    var direct = directUrl(p, e);
    if (direct) {
      var o = {};
      for (var k in init || {}) o[k] = init[k];
      if (isRequest) {
        if (!o.headers) o.headers = input.headers;
        if (!o.signal) o.signal = input.signal;
        if (!o.cache) o.cache = input.cache;
      }
      o.method = method;
      o.mode = 'cors';
      o.credentials = 'omit';
      return nativeFetch(direct, o);
    }
    return joined(p, e, method);
  };

  /* ---- XMLHttpRequest ---- */
  var XHR = XMLHttpRequest.prototype;
  var xOpen = XHR.open, xSend = XHR.send, xHeader = XHR.setRequestHeader;

  XHR.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    this.__jsd = null;
    var p = /^(GET|HEAD)$/i.test(method) ? gamePath(url) : null;
    var e = lookup(p);
    if (e !== undefined) {
      var direct = directUrl(p, e);
      if (direct) args[1] = direct;
      else this.__jsd = { p: p, e: e, args: args, headers: [] };
    }
    return xOpen.apply(this, args);
  };

  XHR.setRequestHeader = function (name, value) {
    if (this.__jsd) this.__jsd.headers.push([name, value]);
    return xHeader.apply(this, arguments);
  };

  XHR.send = function (body) {
    var job = this.__jsd;
    if (!job) return xSend.apply(this, arguments);
    this.__jsd = null;
    var xhr = this;
    var fire = function (type, loaded, total) {
      try {
        xhr.dispatchEvent(new ProgressEvent(type, { lengthComputable: total > 0, loaded: loaded || 0, total: total || 0 }));
      } catch (e) {}
    };
    fire('loadstart', 0, 0);
    blobUrl(job.p, job.e, function (loaded, total) { fire('progress', loaded, total); }).then(function (u) {
      var args = job.args.slice();
      args[1] = u;
      args[2] = true;
      xOpen.apply(xhr, args);
      job.headers.forEach(function (h) { try { xHeader.call(xhr, h[0], h[1]); } catch (e) {} });
      xSend.call(xhr, body);
    }, function (err) {
      console.error(err);
      fire('error', 0, 0);
      fire('loadend', 0, 0);
    });
  };

  /* ---- src properties set from script ---- */
  function mapUrl(value, apply) {
    var p = gamePath(value);
    var e = lookup(p);
    if (e === undefined) return apply(value);
    var direct = directUrl(p, e);
    if (direct) return apply(direct);
    blobUrl(p, e).then(apply, function (err) { console.error(err); apply(value); });
  }

  function hookSrc(proto) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, 'src');
    if (!d || !d.set) return;
    Object.defineProperty(proto, 'src', {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (v) {
        var el = this;
        mapUrl(v, function (u) { d.set.call(el, u); });
      }
    });
  }

  [window.HTMLMediaElement, window.HTMLSourceElement, window.HTMLScriptElement, window.HTMLImageElement]
    .forEach(function (C) { if (C) hookSrc(C.prototype); });

  var setAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (String(name).toLowerCase() === 'src' &&
        (this instanceof HTMLMediaElement || this instanceof HTMLSourceElement ||
         this instanceof HTMLScriptElement || this instanceof HTMLImageElement)) {
      this.src = value;
      return;
    }
    return setAttr.apply(this, arguments);
  };

  /* ---- workers: a worker script on another origin has to start from a blob ---- */
  if (window.Worker) {
    var NativeWorker = window.Worker;
    var Bridged = function (url, options) {
      var p = gamePath(url);
      if (p === null) return new NativeWorker(url, options);
      var e = lookup(p);
      var target = (e !== undefined && directUrl(p, e)) || absolute(url);
      var code = options && options.type === 'module'
        ? 'import ' + JSON.stringify(target) + ';'
        : 'importScripts(' + JSON.stringify(target) + ');';
      return new NativeWorker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), options);
    };
    Bridged.prototype = NativeWorker.prototype;
    window.Worker = Bridged;
  }

  /* ---- page navigation ---- */
  // The page itself lives on the host site, not on jsDelivr (which serves HTML
  // as plain text), so a link to another page of the game has to be loaded by
  // the bridge. The site provides __jsdOpen for that; on its own the bridge
  // rewrites the current document.
  var current = window.__jsdPage || absolute('index.html');

  function withBase(html, pageUrl) {
    var tag = '<base href="' + pageUrl.replace(/[^\/]*$/, '').replace(/"/g, '&quot;') + '">';
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + tag; }) : tag + html;
  }

  // Any URL of a game page -> the same page on the home commit.
  function pageUrl(url) {
    var p = gamePath(url);
    var u = new URL(absolute(url));
    return PREFIX + HOME + '/' + encodePath(p) + u.search + u.hash;
  }

  function openPage(url) {
    url = pageUrl(url);
    var host = null;
    try { host = window.parent !== window && window.parent.__jsdOpen; } catch (e) {}
    if (typeof host === 'function') { host(window, url); return; }
    var u = new URL(url);
    var page = u.href.replace(/[?#].*$/, '');
    window.fetch(page).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (html) {
      try {
        history.replaceState(null, '', new URL(u.search + u.hash, location.href).href);
      } catch (e) {}
      window.__jsdPage = url;
      current = url;
      document.open();
      document.write(withBase(html, page));
      document.close();
    }).catch(function (err) { console.error('[jsd] could not open ' + url, err); });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    var raw = a.getAttribute('href');
    if (raw.charAt(0) === '#') {
      // With <base> pointing elsewhere, "#x" would leave the page.
      ev.preventDefault();
      location.hash = raw;
      return;
    }
    if (gamePath(a.href) === null) return;
    ev.preventDefault();
    openPage(a.href);
  }, true);

  if (window.navigation && window.navigation.addEventListener) {
    window.navigation.addEventListener('navigate', function (ev) {
      if (!ev.cancelable || ev.defaultPrevented || ev.hashChange || ev.downloadRequest) return;
      if (ev.navigationType === 'traverse') return;
      if (ev.destination && ev.destination.sameDocument) return;
      if (ev.navigationType === 'reload') {
        ev.preventDefault();
        openPage(current);
        return;
      }
      var url = ev.destination && ev.destination.url;
      if (!url || gamePath(url) === null) return;
      ev.preventDefault();
      openPage(url);
    });
  }

  window.__jsdBridge = {
    prefix: PREFIX,
    home: HOME,
    path: gamePath,
    url: function (u) {
      var p = gamePath(u), e = lookup(p);
      return e === undefined ? u : directUrl(p, e);
    },
    open: openPage
  };
})();
