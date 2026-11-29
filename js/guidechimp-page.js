/* GuideChimp product page: copy buttons and the live tour. */
(function () {
    'use strict';

    var runButtons = Array.prototype.slice.call(document.querySelectorAll('.gc-run'));
    var statuses = document.querySelectorAll('.gc-status');
    var dock = document.querySelector('.gc-dock');
    var page = document.querySelector('.gc-page');

    function say(message, area, link) {
        Array.prototype.forEach.call(statuses, function (el) {
            el.textContent = '';
            if (area && el !== area) {
                return;
            }
            el.textContent = message;
            if (link) {
                var anchor = document.createElement('a');
                anchor.href = link.href;
                anchor.textContent = link.text;
                el.appendChild(document.createTextNode(' '));
                el.appendChild(anchor);
            }
        });
    }

    /* One status line: beside the button that started the tour, or whichever of the two is shown. */
    function statusFor(button) {
        var side = document.querySelector('.gc-panel .gc-status');
        var hero = document.querySelector('.gc-hero .gc-status');
        if (button && button.closest('.gc-hero')) {
            return hero;
        }
        return window.getComputedStyle(side.parentElement).display === 'none' ? hero : side;
    }

    /* Copy buttons */
    function selectText(el) {
        var range = document.createRange();
        range.selectNodeContents(el);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
    }

    function copy(source, button) {
        var label = button.getAttribute('data-label') || button.textContent;
        button.setAttribute('data-label', label);
        var name = button.getAttribute('data-name') || button.getAttribute('aria-label');
        if (name) {
            button.setAttribute('data-name', name);
        }

        /* A button with its own accessible name announces the result through that name. */
        function show(text, accessibleName) {
            button.textContent = text;
            if (name) {
                button.setAttribute('aria-label', accessibleName);
            }
        }

        function done(text) {
            show(text, text);
            clearTimeout(button.resetTimer);
            button.resetTimer = setTimeout(function () {
                show(label, name);
            }, 2500);
        }

        function failed() {
            selectText(source);
            done('Selected: press Ctrl/Cmd+C');
        }

        if (!navigator.clipboard) {
            failed();
            return;
        }
        navigator.clipboard.writeText(source.textContent).then(function () {
            done('Copied');
        }, failed);
    }

    Array.prototype.forEach.call(document.querySelectorAll('.gc-copy'), function (button) {
        button.setAttribute('aria-live', 'polite');
        button.addEventListener('click', function () {
            copy(document.getElementById(button.getAttribute('data-copy')), button);
        });
    });

    /* Code blocks that scroll must be reachable from the keyboard. */
    function markScrollable() {
        Array.prototype.forEach.call(document.querySelectorAll('.gc-code pre'), function (pre) {
            if (pre.scrollWidth > pre.clientWidth || pre.scrollHeight > pre.clientHeight) {
                pre.setAttribute('tabindex', '0');
                pre.setAttribute('role', 'region');
                pre.setAttribute('aria-label', 'Code sample, scrollable');
            } else {
                pre.removeAttribute('tabindex');
                pre.removeAttribute('role');
                pre.removeAttribute('aria-label');
            }
        });
    }
    markScrollable();
    window.addEventListener('resize', markScrollable);

    /* The navbar wraps to two rows at some widths, so anchors need its real height. */
    var navbar = document.querySelector('.NL_navbar');
    function measureHeader() {
        if (navbar) {
            document.querySelector('.gc-page').style.setProperty('--gc-header', navbar.offsetHeight + 'px');
        }
    }
    measureHeader();
    window.addEventListener('resize', measureHeader);
    window.addEventListener('load', measureHeader);

    /* The page's own steps start collapsed. Open them for their section link. */
    var details = document.getElementById('gc-page-tour');
    details.addEventListener('toggle', markScrollable);
    function openForHash() {
        if (window.location.hash === '#define') {
            details.open = true;
        }
    }
    openForHash();
    window.addEventListener('hashchange', openForHash);

    /* Live tour */
    if (typeof window.GuideChimp !== 'function') {
        runButtons.forEach(function (button) {
            button.disabled = true;
        });
        Array.prototype.forEach.call(statuses, function (el) {
            el.innerHTML = 'The demo can\'t run because the library didn\'t load. Reload the page or <a href="https://github.com/Labs64/GuideChimp/wiki/Examples">see the examples</a>.';
        });
        return;
    }

    var trigger = null;
    var inerted = [];
    var running = false;
    var startY = 0;
    var finished = false;
    var showQuickStart = false;
    /* Elements GuideChimp adds to the body. They must stay usable during a tour. */
    var tourLayers = '.gc-overlay, .gc-control, .gc-interaction, .gc-preloader, .gc-fake-step, .gc-tooltip';

    function headerOffset() {
        var nav = document.querySelector('.NL_navbar');
        return (nav ? nav.offsetHeight : 50) + 16;
    }

    function setInert(el) {
        if (el.tagName !== 'SCRIPT' && !el.inert && !el.matches(tourLayers)) {
            el.inert = true;
            inerted.push(el);
        }
    }

    /* Locks the page except the highlighted element, so that element stays clickable. */
    function lockPage(target) {
        unlockPage();
        if (!target) {
            Array.prototype.forEach.call(document.body.children, setInert);
            return;
        }
        for (var node = target; node && node !== document.body; node = node.parentElement) {
            Array.prototype.forEach.call(node.parentElement.children, function (sibling) {
                if (sibling !== node) {
                    setInert(sibling);
                }
            });
        }
    }

    function unlockPage() {
        inerted.forEach(function (el) {
            el.inert = false;
        });
        inerted = [];
    }

    /* GuideChimp draws its controls as divs, so give them button semantics. */
    function makeButton(el, label) {
        var disabled = /disabled|hidden/.test(el.className);
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', label);
        el.setAttribute('tabindex', disabled ? '-1' : '0');
        if (disabled) {
            el.setAttribute('aria-disabled', 'true');
        }
        el.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                el.click();
            }
        });
    }

    function dressTooltip() {
        var tooltip = document.querySelector('.gc-tooltip');
        if (!tooltip) {
            return;
        }
        var title = tooltip.querySelector('.gc-title');
        var description = tooltip.querySelector('.gc-description');
        tooltip.setAttribute('role', 'dialog');
        tooltip.setAttribute('tabindex', '-1');
        if (title) {
            title.id = 'gc-tour-title';
            tooltip.setAttribute('aria-labelledby', title.id);
        }
        if (description) {
            description.id = 'gc-tour-description';
            tooltip.setAttribute('aria-describedby', description.id);
        }
        [['.gc-close', 'Close the tour'], ['.gc-navigation-prev', 'Previous step'], ['.gc-navigation-next', 'Next step']].forEach(function (pair) {
            var el = tooltip.querySelector(pair[0]);
            if (el) {
                makeButton(el, pair[1]);
            }
        });
        Array.prototype.forEach.call(tooltip.querySelectorAll('.gc-pagination-item'), function (el, i) {
            makeButton(el, 'Go to step ' + (i + 1));
        });
        /* Mark up the command in the last step so it can be read and selected on its own. */
        if (description && description.textContent.indexOf(command) > -1) {
            var parts = description.textContent.split(command);
            var code = document.createElement('code');
            code.id = 'gc-tour-command';
            code.textContent = command;
            description.textContent = '';
            description.appendChild(document.createTextNode(parts[0]));
            description.appendChild(code);
            description.appendChild(document.createTextNode(parts[1]));
        }
        window.requestAnimationFrame(function () {
            tooltip.focus({preventScroll: true});
        });
    }

    var command = document.getElementById('gc-install-command').textContent;
    var steps = JSON.parse(document.getElementById('gc-tour').textContent);
    var last = steps[steps.length - 1];
    last.buttons = [
        {
            title: 'Copy install command',
            class: 'gc-btn gc-btn-dark',
            onClick: function (event) {
                copy(document.getElementById('gc-tour-command'), event.currentTarget);
            }
        },
        {
            title: 'Show the quick start',
            class: 'gc-btn gc-btn-dark',
            onClick: function () {
                finished = true;
                showQuickStart = true;
                this.stop();
            }
        },
        {
            title: 'Done',
            class: 'gc-btn gc-btn-dark',
            onClick: function () {
                finished = true;
                this.stop();
            }
        }
    ];

    var tour = window.GuideChimp(steps, {
        useKeyboard: {previous: [37], next: [39], stop: [27]},
        scrollPadding: headerOffset()
    });

    var openedForTour = false;

    tour.on('onBeforeChange', function (toStep) {
        /* Open the collapsed block before its step is measured. */
        if (toStep.element === '#gc-code-steps' && !details.open) {
            details.open = true;
            openedForTour = true;
        }
        var el = toStep.element && document.querySelector(toStep.element);
        if (el) {
            window.scrollTo(0, el.getBoundingClientRect().top + window.pageYOffset - headerOffset() - 8);
        }
    });
    tour.on('onAfterChange', function (toStep) {
        lockPage(toStep.element && document.querySelector(toStep.element));
        dressTooltip();
    });
    tour.on('onStop', function () {
        running = false;
        page.classList.remove('gc-touring');
        if (openedForTour) {
            details.open = false;
            openedForTour = false;
        }
        unlockPage();
        /* "Finished" means the reader chose an ending button. Closing or pressing Escape is "closed". */
        if (finished) {
            say('Tour finished.', statusFor(trigger), {href: '#start', text: 'Next: run your first tour'});
        } else {
            say('Tour closed. You can run it again.', statusFor(trigger));
        }
        if (showQuickStart) {
            var heading = document.getElementById('install-title');
            heading.setAttribute('tabindex', '-1');
            window.scrollTo(0, heading.getBoundingClientRect().top + window.pageYOffset - headerOffset());
            heading.focus({preventScroll: true});
            updateDock();
            return;
        }
        /* Return the reader to where they started the tour. */
        window.scrollTo(0, startY);
        if (dock && dock.contains(trigger)) {
            dock.hidden = false;
        } else {
            updateDock();
        }
        if (trigger) {
            var target = trigger.offsetParent ? trigger : document.getElementById('gc-run-hero');
            target.focus({preventScroll: true});
        }
    });

    runButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            if (running) {
                return;
            }
            running = true;
            trigger = button;
            startY = window.pageYOffset;
            finished = false;
            showQuickStart = false;
            say('');
            page.classList.add('gc-touring');
            lockPage();
            updateDock();

            function failed() {
                running = false;
                page.classList.remove('gc-touring');
                tour.stop();
                unlockPage();
                updateDock();
                say('The tour didn\'t start. Reload the page and try again.');
            }

            tour.start().then(function (started) {
                if (!started) {
                    failed();
                }
            }, failed);
        });
    });

    /* A small run button appears once the others have scrolled away. */
    var visible = [];
    var narrow = window.matchMedia('(max-width: 991px)');
    var scrollingUp = false;
    var lastY = window.pageYOffset;
    /* Areas the button must not cover: the photo bands' buttons, and the licence and price details. */
    var keepClear = Array.prototype.slice.call(document.querySelectorAll('.gc-band .gc-btn, .gc-licensing'));

    /* On narrow screens the button covers content, so it shows only while scrolling back up. */
    function dockAllowed() {
        if (running || visible.length > 0) {
            return false;
        }
        var covers = keepClear.some(function (el) {
            var box = el.getBoundingClientRect();
            /* The bottom 90px of the screen is where the button sits. */
            return box.bottom > window.innerHeight - 90 && box.top < window.innerHeight;
        });
        /* The licensing section is the last on the page, so anything below its top is off limits. */
        if (covers || keepClear[keepClear.length - 1].getBoundingClientRect().top < window.innerHeight) {
            return false;
        }
        return !narrow.matches || scrollingUp;
    }

    function updateDock() {
        /* A focused button is not hidden from under the keyboard, except while a tour runs. */
        if (dock && (running || !dock.contains(document.activeElement))) {
            dock.hidden = !dockAllowed();
        }
    }

    window.addEventListener('scroll', function () {
        var y = window.pageYOffset;
        if (Math.abs(y - lastY) > 4) {
            scrollingUp = y < lastY;
            lastY = y;
        }
        updateDock();
    }, {passive: true});
    if (narrow.addEventListener) {
        narrow.addEventListener('change', updateDock);
    }

    if (dock && 'IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var i = visible.indexOf(entry.target);
                if (entry.isIntersecting && i < 0) {
                    visible.push(entry.target);
                }
                if (!entry.isIntersecting && i >= 0) {
                    visible.splice(i, 1);
                }
            });
            updateDock();
        });
        runButtons.forEach(function (button) {
            if (!dock.contains(button)) {
                observer.observe(button);
            }
        });
    }
}());
