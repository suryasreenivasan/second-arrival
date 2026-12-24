# Second Arrival

**Find an earthquake by reading its waves.** Every earthquake sends out a fast wave and a slow one. The wait between them tells you how far away it was, and three towns with three distances leave only one place it could have been. You learn to do that here, then find one on your own.

**[Find the earthquake](https://suryasreenivasan.github.io/second-arrival/)**

![Two waves spreading from an earthquake, reaching five towns in turn, then five circles meeting at the quake](docs/waves.webp)

For school students and anyone who has wondered how an earthquake is located within minutes. The only maths is one multiplication.

## The one idea

P waves outrun S waves, so the gap between them grows with distance. The gap is all you need. You don't have to know when the earthquake happened, and the clocks don't even have to be right.

## The path

Most steps ask for a guess first, then have you do it, then say why.

| Step | You do | What it shows |
| --- | --- | --- |
| 1 | move a town until the gap is 10 seconds | a longer gap means further away |
| 2 | mark P and S on a seismograph line | how to read a distance from it |
| 3 | mark three places the quake could have been | one town gives a circle |
| 4 | mark both places that fit two towns | two towns give two answers |
| 5 | read three lines and find the quake | three towns give one |
| 6 | **the challenge**: a new earthquake, no circles drawn, no distances given | whether you have got it |
| 7 | drag quakes and towns anywhere | free play |

- **Mistakes are useful.** "That place is 137 km from Alder Point, and its gap says about 182."
- **The challenge needs the idea.** You read each gap, turn it into a distance and set each circle yourself. There is a new earthquake every time.

![Three seismograph lines and three circles that meet at one place](docs/three.jpg)

## What is real and what is simplified

The country, towns and earthquakes are invented, and the seismograph lines are generated. The method is the real one taught for finding an epicentre.

- The speeds are fixed at 6 km a second for P and 3.5 for S, which are typical for rock in the Earth's crust. That makes each second of gap worth 1 ÷ (1/3.5 − 1/6) = 8.4 km. In the real Earth the speeds change with depth and place, so seismologists use travel-time tables and computer models.
- The quakes here are at the surface. Real ones are often many kilometres deep.
- S waves do usually shake harder than P waves, but real lines can be much harder to read than these.

## Sources

- [Michigan Tech: How can I locate the earthquake epicentre?](https://www.mtu.edu/geo/community/seismology/learn/earthquake-epicenter/) for the three-circle method.
- [USGS: Earthquake travel times](https://www.usgs.gov/programs/earthquake-hazards/earthquake-travel-times) for real P and S − P times.
- [Physical Geology, chapter 9.1](https://opentextbc.ca/geology/chapter/9-1-understanding-earth-through-seismology/) for wave speeds in rock.

## Checks

```
python dev/test_quake.py
python dev/test_page.py
```

They need Python 3 and Edge or Chrome. What the first one measured:

| Check | Result |
| --- | --- |
| Three towns with true distances give one place | worst miss 0.10 km in 200 quakes |
| Marks up to half a second out still land close | all of 200 within 15 km, half within 2.6 km |
| Two circles cross at the quake and one other place | 200 of 200 |
| Both arrivals can be seen on the paper | a simple reader finds P and S within 1 second on all of 400 lines |

The second takes the whole course by mouse and keyboard, reads a line by touch, and checks every step at five screen sizes.

It has not been tried with real students, on a real phone, or in Safari.

## Run it

Open `index.html`, or run `python serve.py`. No libraries, no build step. `python dev/pictures.py` remakes the pictures.

## Licence

[MIT](LICENSE). Made by Surya Sreenivasan.
