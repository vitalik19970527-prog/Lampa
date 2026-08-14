(function () {
  'use strict';

  var manifest = {
    type: 'video',
    version: '1.8.0',
    name: 'Дивитися безкоштовно',
    description: 'Проста кнопка для відкриття онлайн перегляду',
    component: 'bwarch'
  };

  function showMessage(text) {
    if (window && window.Lampa && Lampa.Noty && Lampa.Noty.show) {
      Lampa.Noty.show(text);
    }
  }

  function addButtonSafe() {
    try {
      var active = Lampa.Activity.active();
      if (!active || !active.activity || !active.activity.render) return;

      var root = active.activity.render();
      if (!root || !root.length) return;

      if (root.find('.bwarch-button').length) return;

      var target = root.find('.view--torrent, .view--online, .view--play, .full-start__button, .full-start__buttons, .full-start__actions');
      if (!target.length) {
        target = root;
      }

      var btn = $('<div class="full-start__button selector bwarch-button" data-subtitle="Дивитися безкоштовно"><span>Дивитися безкоштовно</span></div>');

      btn.on('hover:enter', function () {
        try {
          var card = active.card || {};
          var title = card.title || card.name || 'Онлайн';
          Lampa.Activity.push({
            url: '',
            title: 'Онлайн',
            component: 'bwarch',
            movie: card,
            page: 1,
            search: title,
            search_one: title,
            search_two: title,
            clarification: false
          });
        } catch (e) {
          console.warn('bwarch button click fail', e);
          showMessage('Не вдалося відкрити онлайн перегляд');
        }
      });

      target.first().append(btn);
    } catch (e) {
      console.warn('bwarch addButtonSafe fail', e);
    }
  }

  function onlineComponent() {
    return {
      render: function () {
        var wrap = $('<div class="online-empty" style="padding:2em;text-align:center;">');
        var title = $('<div style="font-size:2em;margin-bottom:1em;">Дивитися безкоштовно</div>');
        var text = $('<div style="opacity:0.8;">Плагін запущено. Тут можна розмістити список джерел або відкрити зовнішнє посилання.</div>');
        wrap.append(title).append(text);
        return wrap;
      }
    };
  }

  Lampa.Manifest.plugins = manifest;
  Lampa.Component.add('bwarch', onlineComponent);

  Lampa.Lang.add({
    bwarch_watch: {
      uk: 'Дивитися безкоштовно',
      ru: 'Смотреть бесплатно',
      en: 'Watch free'
    }
  });

  Lampa.Listener.follow('full', function (e) {
    if (e && (e.type === 'complite' || e.type === 'open' || e.type === 'render')) {
      setTimeout(addButtonSafe, 300);
    }
  });

  try {
    if (Lampa.Activity.active() && Lampa.Activity.active().component === 'full') {
      setTimeout(addButtonSafe, 300);
    }
  } catch (e) {
    console.warn('bwarch init fail', e);
  }
})();
