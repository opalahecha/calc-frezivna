# Montserrat

Калькулятор використовує Montserrat 9.000 за [SIL Open Font License](../../../public/OFL-Montserrat.txt). Вихідний файл узято з [Google Fonts, ревізія `76fca9f`](https://github.com/google/fonts/blob/76fca9fd0bb4ea46583f92e978660f3984ab9442/ofl/montserrat/Montserrat%5Bwght%5D.ttf).

Один WOFF2 містить українську кирилицю, латиницю, пунктуацію, валютні й математичні символи калькулятора. Вісь `wght` охоплює діапазон 400–800. Для стилів із вагою 800 браузер використовує власні контури Montserrat цієї насиченості. Знаки, яких немає у вихідному Montserrat, зокрема галочка, відображаються системним шрифтом.

Для повторної генерації збережи вихідний файл як `Montserrat[wght].ttf` у тимчасовій теці. Виконай у ній такі команди.

```sh
python -m pip install 'fonttools[woff]==4.60.1' 'brotli==1.2.1'
fonttools varLib.instancer 'Montserrat[wght].ttf' wght=400:800 -o Montserrat-400-800.ttf
fonttools subset Montserrat-400-800.ttf \
  --output-file=Montserrat-Variable.woff2 --flavor=woff2 --name-IDs='*' \
  --unicodes='U+0000-02FF,U+0400-052F,U+1E00-1EFF,U+2000-206F,U+20A0-20CF,U+2190-2193,U+2212,U+2248,U+2713'
```

Готовий WOFF2 скопіюй до цієї теки. Vite додає хеш до імені файлу у збірці. Текст ліцензії доступний через `public/`. FontTools і вихідний TTF потрібні лише для генерації.
