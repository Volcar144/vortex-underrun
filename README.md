# UNDERRUN - A JS13k GAME

My entry for the 2018 [js13k](https://js13kgames.com/) competition.

Play here: https://phoboslab.org/underrun/

MIT Licensed

Please be aware that this projects makes use of the Sonant-X library (albeit heavily modified) which is published under the zlib license.

## Vortex Arcade build

Run `node build-arcade.mjs` to assemble `web-export/`, then serve the directory over HTTP and open `index.html`. The Arcade build uses the game's original levels, graphics, and music. It adds a Deploy button, starts audio on that action, and fits the game viewport without stretching it.

Use WASD or the arrow keys to move, and the mouse to aim and shoot. The browser needs WebGL. Music is by Andreas Lösch, and the modified Sonant-X source carries its zlib notice.
