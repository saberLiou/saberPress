---
description: Java syntaxes and standard APIs by roadmap.sh/java units, each marked with the Java version it became final
next: false
---

# Version Syntaxes

- Follows the units of [roadmap.sh/java](https://roadmap.sh/java); each point has an example titled with the Java version it became final (preview versions are not counted).
  - Major versions before Java 5 are written as `1.x` (ex. Java 1.2), the version scheme at that time.
- Deprecated syntaxes and APIs are titled with the version they were introduced (`since Java X to Y` once removed in Java Y), and list their lifecycle in the point: **deprecated** (still works, warns) → **marked for removal** (`@Deprecated(forRemoval = true)`, will be removed) → **removed** (no longer compiles).
- Units about libraries and tools rather than the language are left out: Dependency Injection, Build Tools, Web Frameworks, Database Access, Logging Frameworks and Testing.
- Examples follow badminton rules:
  - **Rally point scoring**: every rally scores a point; a game is won at 21 points with a 2-point lead, or by the side reaching 30 first (at 29-29); a match is the best of 3 games.
  - **Service court**: the server serves from the right service court when their score is even, and from the left when it is odd.

## Learn the Basics

### Basic Syntax

- **`main` method** in a class is the entry point of a program.

::: details since Java 1.0

```java
// Match.java: file name must match the public class name
public class Match {
  public static void main(String[] args) {
    System.out.println("Love all, play!"); // the umpire's call to start a match
  }
}
```

:::

- **Compact source files and instance `main`** drop the class, `public`, `static` and `String[] args` for small programs.
  - `java.base` is imported automatically, and `IO` prints and reads the console.

::: details since Java 25

```java
// Match.java
void main() {
  String server = IO.readln("Server: ");
  IO.println(server + " to serve, love all, play!");
}
```

:::

### Lifecycle of a Program

- **`javac` compiles** `.java` to bytecode `.class`, and **`java` runs** it on the JVM (class loading → bytecode verification → interpreting / JIT compiling → garbage collection).

::: details since Java 1.0

```sh
javac Match.java # writes Match.class
java Match       # runs the class, not the file
```

:::

- **JShell** REPL runs snippets without a class.

::: details since Java 9

```sh
jshell
jshell> 19 % 2 == 0 ? "right" : "left" // service court of a server with 19 points
$1 ==> "left"
```

:::

- **Applets** run in a browser plug-in, extending `Applet` instead of having `main`.
  - Deprecated since Java 9 → marked for removal since Java 17 → removed since Java 26.

::: details since Java 1.0 to 26

```java
public class ScoreboardApplet extends java.applet.Applet {
  public void paint(java.awt.Graphics g) {
    g.drawString("21 - 19", 20, 20);
  }
}
```

:::

- **Single-file source launch** compiles in memory and runs without `javac`.

::: details since Java 11

```sh
java Match.java # no .class file written
```

:::

- **Multi-file source launch** compiles other source files the launched file refers to.

::: details since Java 22

```sh
java Match.java # Match.java may use Player.java, Score.java, ... in the same directory tree
```

:::

### Data Types

- **8 primitive types** (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`), with fixed sizes on every platform; everything else is a reference type.

::: details since Java 1.0

```java
int score = 21;
long totalRallies = 1520L;
double courtLength = 13.40;   // meters
float shuttleWeight = 5.05f;  // grams
char serviceCourt = 'R';      // UTF-16 code unit: R for right, L for left
boolean isLet = false;
String player = "saberLiou";  // reference type
```

:::

- **Binary literals** `0b` and **underscores in numeric literals**.

::: details since Java 7

```java
int feathers = 0b1_0000;      // 16 feathers on a shuttlecock
long viewers = 1_000_000L;
```

:::

- **`var`** infers the type of a local variable from its initializer.
  - Only for local variables, not for fields, parameters or return types.

::: details since Java 10

```java
var players = new ArrayList<String>(); // inferred as ArrayList<String>
var score;                             // error: cannot infer type without an initializer
```

:::

### Variables and Scopes

- Local variables are **block scoped**, must be assigned before use, and cannot shadow another local variable in an enclosing block.

::: details since Java 1.0

```java
int score = 0;
{
  int score = 1;  // error: variable score is already defined
  int rally = 2;
}
rally++;          // error: cannot find symbol

int points;
points++;         // error: variable points might not have been initialized
```

:::

- Local variables captured by lambdas or anonymous classes must be **effectively final** (not reassigned), without writing `final`.

::: details since Java 8

```java
String court = "Court 1: ";
players.forEach(p -> System.out.println(court + p)); // court is effectively final
court = "Court 2: "; // makes the lambda above an error: court is no longer effectively final
```

:::

- **`_` as an identifier**.
  - Warns since Java 8 → removed as an identifier, a keyword (compile error) since Java 9 → reused as the unnamed variable since Java 22.

::: details since Java 1.0 to 9

```java
int _ = 21; // Java 8: warning, Java 9 to 21: error: as of release 9, '_' is a keyword; Java 22+: unnamed variable
```

:::

- **`var` in lambda parameters**, mainly to annotate them.

::: details since Java 11

```java
BiFunction<String, String, String> pair = (@NonNull var a, @NonNull var b) -> a + " / " + b; // a doubles pair
```

:::

- **Unnamed variables `_`** for variables that must be declared but are not used.

::: details since Java 22

```java
try {
  Integer.parseInt(input);
} catch (NumberFormatException _) {
  System.out.println("score must be a number");
}

for (var _ : rallies) {
  totalRallies++;
}
```

:::

### Type Casting

- **Widening** conversion is implicit, **narrowing** conversion needs an explicit cast and may lose data.

::: details since Java 1.0

```java
int smashSpeed = 300;                 // km/h
long speed = smashSpeed;              // widening, implicit
byte overflowed = (byte) smashSpeed;  // narrowing, explicit: 44, overflowed
```

:::

- **Autoboxing / unboxing** converts between primitives and their wrapper classes automatically.

::: details since Java 5

```java
Integer boxed = 21;   // autoboxing
int unboxed = boxed;  // unboxing, NullPointerException if boxed is null
```

:::

- **Wrapper class constructors** like `new Integer(1)` always create a new object; use autoboxing or `valueOf()` (cached for small values).
  - Deprecated since Java 9 → marked for removal since Java 16.

::: details since Java 1.0

```java
Integer a = new Integer(21);     // deprecated
Integer b = Integer.valueOf(21); // since Java 5
Integer c = 21;                  // since Java 5: autoboxing, calls valueOf()
```

:::

- **Pattern matching for `instanceof`** casts and binds to a variable in one step.

::: details since Java 16

```java
Object call = "OUT";
if (call instanceof String c && !c.isEmpty()) {
  System.out.println("line judge calls " + c);
}

// before Java 16
if (call instanceof String) {
  String c = (String) call;
  System.out.println("line judge calls " + c);
}
```

:::

### Strings and Methods

- **`String` is immutable**; compare contents by `equals()`, not `==`.

::: details since Java 1.0

```java
String a = "smash";
String b = new String("smash");
a == b;          // false: different objects
a.equals(b);     // true
a.toUpperCase(); // returns a new String "SMASH", a is still "smash"
```

:::

- **`StringBuilder`** builds strings without creating a new `String` on each append (unsynchronized `StringBuffer`).

::: details since Java 5

```java
String[] rally = {"serve", "clear", "drop", "smash"};
StringBuilder log = new StringBuilder();
for (String shot : rally) {
  log.append(shot).append(',');
}
log.toString(); // "serve,clear,drop,smash,"
```

:::

- **`String.join()`** and **`chars()`**.

::: details since Java 8

```java
String.join(" / ", "saberLiou", "Jeffrey");      // "saberLiou / Jeffrey": a doubles pair
"smash".chars().filter(c -> c == 's').count(); // 2
```

:::

- **`isBlank()`, `strip()`, `lines()`, `repeat()`**.

::: details since Java 11

```java
"  ".isBlank();          // true
" saberLiou ".strip();   // "saberLiou", Unicode-aware unlike trim()
"Let! ".repeat(2);        // "Let! Let! "
"21-19\n21-17".lines();  // Stream<String> of "21-19", "21-17"
```

:::

- **Text blocks `"""`** for multi-line strings, and **`formatted()`**.

::: details since Java 15

```java
String scoreboard = """
    {
      "server": "%s",
      "score": "%d-%d"
    }
    """.formatted("saberLiou", 20, 18);
```

:::

### Math Operations

- **Integer division truncates**, `%` keeps the sign of the dividend, and **integer overflow wraps silently**.

::: details since Java 1.0

```java
21 / 2;                    // 10: the interval comes when the leading score reaches 11
19 % 2;                    // 1: odd score, serve from the left service court
-7 % 2;                    // -1
Integer.MAX_VALUE + 1;     // -2147483648: overflowed silently
400.0 / 3;                 // 133.33333333333334: court fee split by 3 players
```

:::

- **`BigDecimal`** for exact decimal arithmetic, ex. money.

::: details since Java 1.1

```java
new BigDecimal("400").divide(new BigDecimal("3"), 2, RoundingMode.HALF_UP); // 133.33: court fee per player, RoundingMode since Java 5
new BigDecimal("400").divide(new BigDecimal("3")); // ArithmeticException: non-terminating decimal
```

:::

- **`Math.addExact()`, `multiplyExact()`** throw on overflow, and **`Math.floorMod()`** returns a non-negative result for a positive divisor.

::: details since Java 8

```java
Math.addExact(Integer.MAX_VALUE, 1); // ArithmeticException
Math.floorMod(-1, 4);                // 3: the player before player 0, in a rotation of 4 doubles players
-1 % 4;                              // -1
```

:::

- **`strictfp`** forced IEEE 754 floating-point results on every platform.
  - Redundant since Java 17, warns when used, as all floating-point math is strict.

::: details since Java 1.2

```java
strictfp double flightTime(double distance, double speed) { // Java 17+: warning: as of release 17, all floating-point expressions are evaluated strictly
  return distance / speed;
}
```

:::

- **`Math.clamp()`** limits a value to a range.

::: details since Java 21

```java
Math.clamp(40, 18, 35); // 35: string tension in lbs, kept within 18 to 35
```

:::

### Arrays

- **Fixed length** with `length` field, elements initialized to default values (`0`, `false`, `null`).

::: details since Java 1.0

```java
int[] scores = new int[3];          // [0, 0, 0]: points in each of 3 games
int[] games = {21, 19, 21};
int[][] serviceCourts = new int[2][2]; // 2 sides × 2 service courts
games.length;                       // 3: a field, not a method
System.out.println(games);          // [I@1b6d3586: type and hash, not elements
```

:::

- **`java.util.Arrays`** utilities: `sort()`, `fill()`, `asList()`.

::: details since Java 1.2

```java
Arrays.sort(games);                 // [19, 21, 21]
Arrays.fill(scores, -1);            // [-1, -1, -1]: games not played yet
List<String> pair = Arrays.asList("saberLiou", "Jeffrey"); // fixed-size list backed by the array
```

:::

- **`Arrays.toString()`** to print an array.

::: details since Java 5

```java
Arrays.toString(games); // "[21, 19, 21]"
```

:::

- **`Arrays.stream()`**.

::: details since Java 8

```java
Arrays.stream(games).sum(); // 61: points won in the match
```

:::

### Conditionals

- **`if` / `else`**, ternary `? :`, and **`switch`** on integers and `char` with fall-through `case`.

::: details since Java 1.0

```java
String serviceCourt = score % 2 == 0 ? "right" : "left";

switch (gamesWon) {
  case 0:
  case 1:
    System.out.println("match in progress");
    break;     // without break, falls through to the next case
  case 2:
    System.out.println("match won");
    break;
}
```

:::

- **`switch` on `String`**.

::: details since Java 7

```java
switch (call) {
  case "IN":
    System.out.println("point");
    break;
  case "OUT":
  case "NET":
    System.out.println("fault");
    break;
  default:
    System.out.println("let");
}
```

:::

- **Switch expressions** with `->` (no fall-through) and `yield`.

::: details since Java 14

```java
String decision = switch (call) {
  case "IN" -> "point";
  case "OUT", "NET" -> "fault";
  case "LET" -> {
    System.out.println("replay the rally");
    yield "let";
  }
  default -> "unknown";
};
```

:::

- **Pattern matching for `switch`**, with `when` guards and `case null`.

::: details since Java 21

```java
String describe(Object shot) {
  return switch (shot) {
    case null -> "no shot";
    case Integer speed when speed >= 300 -> "smash at " + speed + " km/h";
    case Integer speed -> "drive at " + speed + " km/h";
    case String name -> name;
    default -> "unknown";
  };
}
```

:::

### Loops

- **`for`, `while`, `do`-`while`**, and **labeled `break` / `continue`** to jump out of nested loops.

::: details since Java 1.0

```java
match:
for (int game = 1; game <= 3; game++) {
  for (int rally = 1; ; rally++) {
    if (isLet(game, rally)) continue;     // replay: no point awarded
    if (isGameOver(game)) continue match; // next game
    if (isRetired(game)) break match;     // a player retires: the match ends
  }
}

do {
  score = playRally(score);
} while (!isGameOver(score));
```

:::

- **Enhanced `for`** over arrays and `Iterable`.

::: details since Java 5

```java
for (String player : players) {
  System.out.println(player);
}
```

:::

- **`forEach()`** with lambdas, and **`IntStream.range()`**.

::: details since Java 8

```java
players.forEach(System.out::println);
IntStream.range(1, 4).forEach(game -> System.out.println("Game " + game)); // Game 1, Game 2, Game 3
```

:::

## Object Oriented Programming

### Classes and Objects

- A **class** defines fields, constructors and methods; `new` creates an **object** on the heap.
  - Every class extends `Object`, and gets a default no-argument constructor if no constructor is declared.

::: details since Java 1.0

```java
public class Player {
  private String name;
  private int ranking;

  public Player(String name, int ranking) {
    this.name = name;
    this.ranking = ranking;
  }
}

Player saber = new Player("saberLiou", 1);
```

:::

### Attributes and Methods

- **Fields** have default values; **methods** have a return type or `void`.

::: details since Java 1.0

```java
class Scoreboard {
  int points; // 0 by default: love

  void winRally() {
    points++;
  }

  int getPoints() {
    return points;
  }
}
```

:::

- **Varargs** `Type...` accepts any number of arguments as an array.

::: details since Java 5

```java
int totalPoints(int... games) {
  int total = 0;
  for (int points : games) total += points;
  return total;
}

totalPoints(21, 21);     // 42: won in 2 games
totalPoints(21, 19, 21); // 61: won in 3 games
```

:::

### Access Specifiers

- From most to least visible: **`public`** → **`protected`** (package + subclasses) → **package-private** (no keyword) → **`private`** (the class only).

::: details since Java 1.0

```java
package com.example.badminton;

public class Match {
  public String id;            // everywhere
  protected int[] scores;      // com.example.badminton + subclasses
  int courtNumber;             // com.example.badminton only
  private String umpireNote;   // Match only
}
```

:::

- **Module `exports`**: `public` types are visible outside a module only if their package is exported. See [Modules](#modules).

::: details since Java 9

```java
// module-info.java
module com.example.badminton {
  exports com.example.badminton;  // public types in com.example.badminton.internal stay hidden
}
```

:::

### Static Keyword

- **`static`** members belong to the class, shared by all instances, accessed without an object.

::: details since Java 1.0

```java
class Game {
  static int gamesPlayed = 0;
  static final int POINTS_TO_WIN = 21; // constants
  static final int MAX_POINTS = 30;

  Game() {
    gamesPlayed++;
  }

  static String rules() {
    return "first to " + POINTS_TO_WIN + ", capped at " + MAX_POINTS; // cannot access instance members here
  }
}

Game.rules();
```

:::

- **Static import** `import static` uses static members without the class name.

::: details since Java 5

```java
import static com.example.badminton.Game.POINTS_TO_WIN;

boolean reached = score >= POINTS_TO_WIN;
```

:::

- **Static members in inner classes**.

::: details since Java 16

```java
class Tournament {
  class Match {
    static int played = 0; // error before Java 16
  }
}
```

:::

### Final Keyword

- **`final` variable** cannot be reassigned (the object it refers to can still be mutated); **`final` method** cannot be overridden; **`final` class** cannot be extended.

::: details since Java 1.0

```java
final List<String> players = new ArrayList<>();
players.add("saberLiou");      // ok: mutates the object
players = new ArrayList<>();   // error: cannot assign a value to final variable players

final class Shuttlecock {}     // like String, cannot be extended
class FeatherShuttle extends Shuttlecock {} // error: cannot inherit from final Shuttlecock
```

:::

- **Effectively final**: see [Variables and Scopes](#variables-and-scopes).

::: details since Java 8

```java
int pointsToWin = 21;          // not declared final, but never reassigned
Predicate<Integer> isGamePoint = score -> score == pointsToWin - 1;
```

:::

### Nested Classes

- **Static nested**, **inner** (bound to an outer instance), **local** (in a method) and **anonymous** classes.

::: details since Java 1.1

```java
class Match {
  private int score = 0;

  static class Rules {}          // new Match.Rules()

  class Umpire {                 // match.new Umpire()
    void callPoint() {
      score++;                   // accesses the outer instance
    }
  }

  void start() {
    Runnable announcer = new Runnable() { // anonymous class
      @Override
      public void run() {
        System.out.println("score: " + score);
      }
    };
  }
}
```

:::

- **Local records, enums and interfaces**.

::: details since Java 16

```java
void play() {
  record Rally(String winner, int shots) {}
  enum Side { LEFT, RIGHT }
  var rally = new Rally("saberLiou", 12);
}
```

:::

### Packages

- **`package`** groups classes by directory, and **`import`** uses them by simple name; `java.lang` is imported implicitly.

::: details since Java 1.0

```java
// src/com/example/badminton/Match.java
package com.example.badminton;

import java.util.List;
import java.util.*;           // all types in java.util, not its subpackages
```

:::

- **Module import declarations** `import module` import all packages exported by a module. See [Modules](#modules).

::: details since Java 25

```java
import module java.base;      // java.util, java.io, java.time, ...
```

:::

## More about OOP

### Object Lifecycle

- **Constructor** creates an object; it is **garbage collected** once unreachable, with no destructor.

::: details since Java 1.0

```java
Shuttlecock shuttle = new Shuttlecock();
shuttle = null; // a worn-out shuttle is unreachable, collectable by the GC at any later time
```

:::

- **`AutoCloseable` + try-with-resources** releases resources deterministically.

::: details since Java 7

```java
class CourtBooking implements AutoCloseable {
  CourtBooking() {
    System.out.println("book the court");
  }

  @Override
  public void close() {
    System.out.println("release the court");
  }
}

try (var booking = new CourtBooking()) {
  System.out.println("play");
} // book → play → release, even if an exception is thrown
```

:::

- **`finalize()`** runs before garbage collection, but is not guaranteed to run, or to run in time.
  - Deprecated since Java 9 → marked for removal since Java 18.

::: details since Java 1.0

```java
@Override
protected void finalize() {} // deprecated
```

:::

- **`Cleaner`** registers a cleanup action run after an object becomes unreachable, instead of `finalize()`.

::: details since Java 9

```java
class CourtBooking implements AutoCloseable {
  private static final Cleaner CLEANER = Cleaner.create();
  private final Cleaner.Cleanable cleanable;

  CourtBooking() {
    // the action must not capture `this`, or the booking never becomes unreachable
    cleanable = CLEANER.register(this, () -> System.out.println("release the court"));
  }

  @Override
  public void close() {
    cleanable.clean(); // runs the action now, at most once
  }
}

try (var booking = new CourtBooking()) {} // close() releases now
new CourtBooking();                       // forgot close(): Cleaner releases after GC, as a safety net
```

:::

### Inheritance

- **`extends`** a single class, **`super`** calls the parent's constructor or methods.

::: details since Java 1.0

```java
class Player {
  String name;

  Player(String name) {
    this.name = name;
  }
}

class DoublesPlayer extends Player {
  String partner;

  DoublesPlayer(String name, String partner) {
    super(name); // must be the first statement before Java 25
    this.partner = partner;
  }
}
```

:::

- **Sealed classes** restrict which classes may extend them with `sealed` / `permits`, and subclasses declare `final`, `sealed` or `non-sealed`.

::: details since Java 17

```java
sealed class Shot permits Smash, Clear {}
final class Smash extends Shot {}
non-sealed class Clear extends Shot {}  // open again for extension
class Serve extends Shot {}             // error: not allowed in the sealed hierarchy
```

:::

- **Flexible constructor bodies** allow statements before `super(...)`, ex. validating arguments.

::: details since Java 25

```java
class JuniorPlayer extends Player {
  JuniorPlayer(String name, int age) {
    if (age >= 19) throw new IllegalArgumentException("juniors are under 19");
    super(name);
  }
}
```

:::

### Abstraction

- **`abstract` class** cannot be instantiated, and may have abstract methods for subclasses to implement, alongside fields and concrete methods.

::: details since Java 1.0

```java
abstract class Match {
  abstract int playersPerSide();

  String describe() {
    return playersPerSide() + " vs " + playersPerSide();
  }
}

class DoublesMatch extends Match {
  @Override
  int playersPerSide() {
    return 2;
  }
}

new Match();                    // error: Match is abstract
new DoublesMatch().describe();  // "2 vs 2"
```

:::

### Encapsulation

- Hides fields with **`private`**, and exposes behavior through methods.

::: details since Java 1.0

```java
class Score {
  private int points;

  public int getPoints() {
    return points;
  }

  public void winRally() {
    if (points == 30) throw new IllegalStateException("the game ends at 30");
    points++;
  }
}
```

:::

- **Records** generate private final fields with accessors, for immutable data carriers. See [Record](#record).

::: details since Java 16

```java
record Score(int server, int receiver) {}

new Score(21, 19).server(); // 21, no setter
```

:::

### Interfaces

- **`interface`** declares abstract methods; a class may **`implements`** multiple interfaces.

::: details since Java 1.0

```java
interface Server { void serve(); }
interface Receiver { void receive(); }

class SinglesPlayer implements Server, Receiver {
  public void serve() {}
  public void receive() {}
}
```

:::

- **`default` and `static` methods** in interfaces.

::: details since Java 8

```java
interface Umpire {
  String court();

  default String start() {
    return court() + ": love all, play";
  }

  static Umpire of(String court) {
    return () -> court;
  }
}

Umpire.of("Court 1").start(); // "Court 1: love all, play"
```

:::

- **`private` methods** in interfaces.

::: details since Java 9

```java
interface Umpire {
  String court();

  default String start() {
    return prefix() + "love all, play";
  }

  default String interval() {
    return prefix() + "interval";
  }

  private String prefix() {
    return court() + ": ";
  }
}
```

:::

- **Sealed interfaces**.

::: details since Java 17

```java
sealed interface Shot permits Smash, Drop, Clear {}
record Smash(int speed) implements Shot {}
record Drop(boolean sliced) implements Shot {}
record Clear(boolean attacking) implements Shot {}
```

:::

### Method Chaining

- Methods **return `this`** (or a new object for immutable types), so calls chain in one expression, ex. builders.

::: details since Java 1.0

```java
class MatchBuilder {
  private final StringBuffer summary = new StringBuffer("Singles");

  MatchBuilder between(String a, String b) {
    summary.append(": ").append(a).append(" vs ").append(b); // StringBuffer chains too
    return this;
  }

  MatchBuilder bestOf(int games) {
    summary.append(", best of ").append(games);
    return this;
  }

  String build() {
    return summary.toString();
  }
}

new MatchBuilder().between("saberLiou", "Jeffrey").bestOf(3).build(); // "Singles: saberLiou vs Jeffrey, best of 3"
```

:::

### Enums

- **`enum`** is a class with a fixed set of instances, which may have fields, constructors and methods, and works in `switch`.
  - `values()`, `valueOf()`, `ordinal()`, and `EnumMap` / `EnumSet` for enum keys.

::: details since Java 5

```java
enum Event {
  MS(1), WS(1), MD(2), WD(2), XD(2); // men's / women's singles, men's / women's / mixed doubles

  private final int playersPerSide;

  Event(int playersPerSide) {
    this.playersPerSide = playersPerSide;
  }

  int playersPerSide() {
    return playersPerSide;
  }
}

Event.valueOf("XD").playersPerSide(); // 2
for (Event e : Event.values()) {}

switch (event) {
  case MS: case WS: System.out.println("singles court: 5.18 m wide"); break; // constant without Event.
  default: System.out.println("doubles court: 6.10 m wide");
}
```

:::

### Record

- **`record`** declares an immutable data class: private final fields, canonical constructor, accessors, `equals()`, `hashCode()` and `toString()` are generated.
  - **Compact constructor** validates or normalizes arguments without repeating the parameters.

::: details since Java 16

```java
record Score(int server, int receiver) {
  Score { // compact constructor
    if (server < 0 || server > 30 || receiver < 0 || receiver > 30) {
      throw new IllegalArgumentException("a score is between 0 and 30");
    }
  }
}

var score = new Score(21, 19);
score.server();                      // 21: accessor without `get`
score.equals(new Score(21, 19));     // true: compares fields
score.toString();                    // "Score[server=21, receiver=19]"
```

:::

- **Record patterns** deconstruct records in `instanceof` and `switch`, nested as well.

::: details since Java 21

```java
if (obj instanceof Score(int server, int receiver)) {
  System.out.println(server + "-" + receiver);
}

String describe(Shot shot) {
  return switch (shot) { // exhaustive over the sealed Shot: no default needed
    case Smash(int speed) when speed >= 400 -> "killer smash";
    case Smash(int speed) -> "smash";
    case Drop(boolean sliced) -> sliced ? "sliced drop" : "drop";
    case Clear(boolean attacking) -> attacking ? "attacking clear" : "defensive clear";
  };
}
```

:::

### Method Overloading / Overriding

- **Overloading**: same name, different parameter lists in one class, chosen at compile time. **Overriding**: a subclass redefines an inherited method with the same signature, chosen at runtime.

::: details since Java 1.0

```java
class Scoreboard {
  void show(int points) {}
  void show(String call) {}  // overloading
}

class LedScoreboard extends Scoreboard {
  void show(String call) {}  // overriding
}
```

:::

- **`@Override`** lets the compiler check the method really overrides, and **covariant return types** allow a more specific return type.

::: details since Java 5

```java
class Shuttlecock {
  Shuttlecock replace() {
    return new Shuttlecock();
  }
}

class FeatherShuttle extends Shuttlecock {
  @Override
  FeatherShuttle replace() {   // covariant return type
    return new FeatherShuttle();
  }

  @Override
  void replace(int count) {}   // error: method does not override a method from its superclass
}
```

:::

### Initializer Block

- **Static initializer** `static { }` runs once when the class is loaded.

::: details since Java 1.0

```java
class Rules {
  static final Map<String, Integer> POINTS = new HashMap<>();

  static {
    POINTS.put("TO_WIN", 21);
    POINTS.put("MAX", 30);
  }
}
```

:::

- **Instance initializer** `{ }` runs before the constructor body on every `new`, right after `super()`.

::: details since Java 1.1

```java
class Match {
  {
    System.out.println("1. toss to choose service or side");
  }

  Match() {
    System.out.println("2. love all, play");
  }
}
```

:::

### Static vs Dynamic Binding

- **Static binding** (compile time, by the declared type): overloaded, `static`, `private` and `final` methods, and fields. **Dynamic binding** (runtime, by the actual type): overridden instance methods.

::: details since Java 1.0

```java
class Player {
  String event = "singles";
  static String sport() { return "badminton"; }
  String serve() { return "long serve"; }
}

class DoublesPlayer extends Player {
  String event = "doubles";
  static String sport() { return "doubles badminton"; } // hides, not overrides
  String serve() { return "short serve"; }
}

Player p = new DoublesPlayer();
p.serve(); // "short serve": dynamic binding
p.sport(); // "badminton": static binding, should be written as Player.sport()
p.event;   // "singles": fields are not polymorphic
```

:::

### Pass by Value / Pass by Reference

- Java is **always pass by value**: primitives pass a copy of the value, objects pass a copy of the reference.
  - A method can mutate the object through the copied reference, but reassigning the parameter does not affect the caller.

::: details since Java 1.0

```java
void reassign(StringBuffer rallyLog) {
  rallyLog = new StringBuffer("new rally"); // only the local copy of the reference changes
}

void mutate(StringBuffer rallyLog) {
  rallyLog.append(", smash");               // mutates the object the caller also refers to
}

StringBuffer rallyLog = new StringBuffer("serve");
reassign(rallyLog); // still "serve"
mutate(rallyLog);   // now "serve, smash"
```

:::

## Exception Handling

- **Checked exceptions** (`Exception`) must be caught or declared by `throws`; **unchecked exceptions** (`RuntimeException`) and `Error` need not.

::: details since Java 1.0

```java
String readScore(String file) throws IOException { // checked: callers must handle it
  BufferedReader reader = new BufferedReader(new FileReader(file));
  try {
    return reader.readLine();
  } finally {
    reader.close();                                // always runs
  }
}

Integer.parseInt("21-19"); // unchecked NumberFormatException: no throws needed
```

:::

- **try-with-resources** closes `AutoCloseable` resources, and **multi-catch** `|` handles several exception types in one block.

::: details since Java 7

```java
try (var reader = Files.newBufferedReader(path)) {
  int points = Integer.parseInt(reader.readLine());
} catch (IOException | NumberFormatException e) {
  System.err.println(e.getMessage());
}
```

:::

- **Effectively final variables in try-with-resources** without redeclaring them.

::: details since Java 9

```java
var reader = Files.newBufferedReader(path);
try (reader) {
  reader.readLine();
}
```

:::

## Lambda Expressions

- **Lambda** `(params) -> body` implements a functional interface (one abstract method) concisely; **method references** `Class::method` refer to an existing method.

::: details since Java 8

```java
Comparator<Player> byRanking = (a, b) -> Integer.compare(a.ranking(), b.ranking());
Comparator<Player> byRanking2 = Comparator.comparingInt(Player::ranking); // method reference

Runnable interval = () -> System.out.println("interval: 60 seconds");
Function<String, Integer> parse = Integer::parseInt;  // static method
Supplier<List<String>> newSquad = ArrayList::new;     // constructor

// before Java 8: anonymous class
Runnable old = new Runnable() {
  @Override
  public void run() {
    System.out.println("interval: 60 seconds");
  }
};
```

:::

## Annotations

- **Annotations** add metadata to code, read by the compiler, tools or reflection, ex. `@Override`, `@Deprecated`, `@SuppressWarnings`.

::: details since Java 5

```java
@Retention(RetentionPolicy.RUNTIME) // available to reflection
@Target(ElementType.METHOD)
@interface Scoring {
  String value();
  int pointsToWin() default 21;
}

class Game {
  @Scoring("rally point")
  void play() {}
}

Game.class.getDeclaredMethod("play").getAnnotation(Scoring.class).pointsToWin(); // 21
```

:::

- **Repeatable annotations** and **type annotations** (on any use of a type).

::: details since Java 8

```java
@Repeatable(Sessions.class)
@interface Session { String day(); }
@interface Sessions { Session[] value(); }

@Session(day = "TUE")
@Session(day = "THU")
void training() {}

List<@NonNull String> players; // type annotation
```

:::

## Modules

- **Java Platform Module System**: `module-info.java` declares which modules it `requires` and which packages it `exports`; the JDK itself is split into modules.

::: details since Java 9

```java
// src/module-info.java
module com.example.badminton {
  requires java.net.http;               // dependency on another module
  exports com.example.badminton.api;    // only this package is visible to other modules
  opens com.example.badminton.model;    // allows deep reflection, ex. by JSON libraries
}
```

:::

- **Packages vs modules**: a package only names classes; a module also hides packages and checks dependencies.

::: details since Java 9

```java
// without modules: every public type is visible, dependencies are found at run time
com.example.badminton.internal.Umpire umpire;  // compiles, no import needed
// missing JAR on the classpath → NoClassDefFoundError mid-match

// module-info.java
module com.example.badminton {
  exports com.example.badminton.api;  // internal stays hidden
}

// Match.java in com.example.badminton, without `requires java.sql`
import java.sql.Timestamp;  // error: package java.sql is not visible
// missing module → fails at startup, not mid-match
```

:::

- **Module import declarations** `import module` import more than `.*` but rank lower.

::: details since Java 25

```java
import module java.base;     // java.util, java.util.function, java.io, ...
import module java.desktop;  // java.awt, ... + java.xml via `requires transitive`
import java.util.List;       // single-type > .* > module, so it beats java.awt.List

List<String> players = new ArrayList<>();
```

:::

## Optionals

- **`Optional<T>`** represents a return value that may be absent, instead of returning `null`.

::: details since Java 8

```java
Optional<Player> findSeed(int seed) {
  return Optional.ofNullable(seeds.get(seed));
}

String name = findSeed(1)
    .map(Player::name)
    .filter(n -> !n.isEmpty())
    .orElse("unseeded");
```

:::

- **`ifPresentOrElse()`, `or()`, `stream()`**.

::: details since Java 9

```java
findSeed(1).ifPresentOrElse(
    p -> System.out.println(p.name()),
    () -> System.out.println("no first seed"));

findSeed(1).or(() -> findQualifier(1));
```

:::

- **`orElseThrow()`** without arguments.

::: details since Java 10

```java
Player topSeed = findSeed(1).orElseThrow(); // NoSuchElementException if empty, clearer than get()
```

:::

- **`isEmpty()`**.

::: details since Java 11

```java
if (findSeed(1).isEmpty()) {
  System.out.println("no first seed");
}
```

:::

## Collections

### Array vs ArrayList

- **Array** has a fixed length and holds primitives; **`ArrayList`** resizes automatically and holds objects only.

::: details since Java 1.2

```java
int[] games = {21, 19, 21};
games[1] = 23;               // a 23-21 game after deuce
games.length;

List scores = new ArrayList(); // raw type before generics in Java 5
scores.add(21);              // objects only: 21 is autoboxed to Integer since Java 5
scores.get(0);
scores.size();
```

:::

- **`List.of()`** creates an unmodifiable list.

::: details since Java 9

```java
List<String> pair = List.of("saberLiou", "Jeffrey");
pair.add("guest"); // UnsupportedOperationException: a doubles pair has 2 players
```

:::

- **Sequenced collections**: `getFirst()`, `getLast()`, `reversed()` on `List`, `Deque`, `LinkedHashSet`, ...

::: details since Java 21

```java
rallies.getFirst(); // the first rally, instead of rallies.get(0)
rallies.getLast();  // the last rally, instead of rallies.get(rallies.size() - 1)
rallies.reversed(); // a reversed view, ex. for a replay from the end
```

:::

### Set

- **`Set`** holds no duplicates: `HashSet` (unordered), `LinkedHashSet` (insertion order, since Java 1.4), `TreeSet` (sorted).

::: details since Java 1.2

```java
Set<String> countries = new HashSet<>(Arrays.asList("TPE", "JPN", "TPE"));
countries.size();           // 2
countries.contains("JPN");  // true, O(1) by hashCode() and equals()
new TreeSet<>(countries);   // [JPN, TPE]: sorted
```

:::

- **`Set.of()`**.

::: details since Java 9

```java
Set.of("MS", "WS");  // unmodifiable
Set.of("MS", "MS");  // IllegalArgumentException: duplicate element
```

:::

### Map

- **`Map`** maps keys to values: `HashMap`, `LinkedHashMap` (since Java 1.4), `TreeMap`.

::: details since Java 1.2

```java
Map<String, Integer> rankings = new HashMap<>();
rankings.put("saberLiou", 1);
rankings.get("saberLiou"); // 1
rankings.get("Jeffrey");   // null
rankings.containsKey("saberLiou");
```

:::

- **`getOrDefault()`, `putIfAbsent()`, `computeIfAbsent()`, `merge()`, `forEach()`**.

::: details since Java 8

```java
Map<String, Integer> points = new HashMap<>();
for (String winner : rallyWinners) {
  points.merge(winner, 1, Integer::sum);
}
points.getOrDefault("Jeffrey", 0);

Map<String, List<String>> byCountry = new HashMap<>();
byCountry.computeIfAbsent("TPE", k -> new ArrayList<>()).add("saberLiou");

points.forEach((player, p) -> System.out.println(player + ": " + p));
```

:::

- **`Map.of()`, `Map.entry()`**.

::: details since Java 9

```java
Map<String, Integer> rules = Map.of("TO_WIN", 21, "MAX", 30); // unmodifiable, up to 10 pairs
Map.ofEntries(Map.entry("TO_WIN", 21), Map.entry("MAX", 30));
```

:::

### Queue

- **`Queue`** for first-in-first-out: `offer()`, `poll()`, `peek()` return special values, while `add()`, `remove()`, `element()` throw; **`PriorityQueue`** polls the smallest element first.

::: details since Java 5

```java
Queue<String> waitingList = new LinkedList<>(); // players waiting for a court
waitingList.offer("saberLiou");
waitingList.offer("Jeffrey");
waitingList.poll();   // "saberLiou"
waitingList.poll();   // "Jeffrey"
waitingList.poll();   // null: no one waiting

Queue<Integer> seeds = new PriorityQueue<>(Arrays.asList(5, 1, 3));
seeds.poll();         // 1: the top seed first
Queue<Integer> highestFirst = new PriorityQueue<>(10, Collections.reverseOrder());
```

:::

### Stack

- **`Stack`** is a legacy synchronized class extending `Vector`; use `Deque` as a stack instead. See [Dequeue](#dequeue).

::: details since Java 1.0

```java
Stack tube = new Stack(); // a tube of shuttles: the last one in is the first one out
tube.push("shuttle 1");
tube.push("shuttle 2");
tube.peek(); // "shuttle 2"
tube.pop();  // "shuttle 2"
```

:::

### Dequeue

- **`Deque`** (double-ended queue) adds and removes at both ends, as a queue or a stack; **`ArrayDeque`** is faster than `Stack` and `LinkedList`.

::: details since Java 6

```java
Deque<String> tube = new ArrayDeque<>();
tube.offerFirst("shuttle 2");
tube.offerFirst("shuttle 1");
tube.offerLast("shuttle 3"); // [shuttle 1, shuttle 2, shuttle 3]
tube.pollFirst();            // "shuttle 1": from the cap end
tube.pollLast();             // "shuttle 3": from the bottom end

Deque<Integer> history = new ArrayDeque<>(); // as a stack: undo an umpire's wrong call
history.push(20);
history.push(21);
history.pop(); // 21
```

:::

### Iterator

- **`Iterator`** traverses a collection with `hasNext()` / `next()`, and is the only safe way to `remove()` while iterating.

::: details since Java 1.2

```java
Iterator it = players.iterator();
while (it.hasNext()) {
  if (((Player) it.next()).isInjured()) it.remove(); // ok
}
```

:::

- **`Iterable`** enables the enhanced `for` on custom types; removing in it throws.

::: details since Java 5

```java
for (Player p : players) {
  if (p.isInjured()) players.remove(p); // ConcurrentModificationException
}
```

:::

- **`removeIf()`**.

::: details since Java 8

```java
players.removeIf(Player::isInjured);
```

:::

### Generic Collections

- **Generics** `<T>` check element types at compile time instead of casting from `Object`; type arguments are erased at runtime.
  - **Wildcards**: `? extends T` to read (producer), `? super T` to write (consumer).

::: details since Java 5

```java
List raw = new ArrayList();               // before Java 5: raw type
raw.add("saberLiou");
String s = (String) raw.get(0);           // cast required, ClassCastException at runtime if wrong

List<String> players = new ArrayList<String>();
players.add(21);                          // error at compile time

double average(List<? extends Number> scores) { // accepts List<Integer>, List<Double>, ...
  double total = 0;
  for (Number n : scores) total += n.doubleValue();
  return total / scores.size();
}

<T extends Comparable<T>> T best(List<T> list) { // generic method with a bound
  return Collections.max(list);
}
```

:::

- **Diamond operator `<>`** infers type arguments of the constructor.

::: details since Java 7

```java
List<String> players = new ArrayList<>();
Map<String, List<Integer>> gameScores = new HashMap<>();
```

:::

## I/O Operations

- **`java.io` streams**: byte streams (`InputStream` / `OutputStream`) and character streams (`Reader` / `Writer`, since Java 1.1), wrapped by buffered decorators.

::: details since Java 1.0

```java
BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
String score = reader.readLine(); // ex. "21-19"
```

:::

- **`BufferedReader.lines()`**.

::: details since Java 8

```java
try (var reader = new BufferedReader(new FileReader("rallies.txt"))) {
  reader.lines().filter(l -> !l.isEmpty()).forEach(System.out::println);
}
```

:::

- **`InputStream.readAllBytes()`, `transferTo()`**.

::: details since Java 9

```java
try (var in = new FileInputStream("final.mp4"); var out = new FileOutputStream("final-backup.mp4")) {
  in.transferTo(out); // copies all bytes of the match video
}
```

:::

- **`Runtime.exec(String)`** splits the command line by spaces, breaking arguments with spaces; use `exec(String[])` or `ProcessBuilder` (since Java 5).
  - Deprecated since Java 18.

::: details since Java 1.0

```java
Runtime.getRuntime().exec("ls match videos");                 // deprecated: runs `ls` with "match" and "videos"
new ProcessBuilder("ls", "match videos").inheritIO().start();  // since Java 5
```

:::

## File Operations

- **`java.io.File`** for paths and file metadata.

::: details since Java 1.0

```java
File file = new File("results/final.txt");
file.exists();
file.delete(); // returns false on failure, without a reason
```

:::

- **NIO.2 `Path` and `Files`** with better errors, symbolic links and file attributes.

::: details since Java 7

```java
Path path = Paths.get("results", "final.txt");
List<String> lines = Files.readAllLines(path, StandardCharsets.UTF_8);
Files.createDirectories(Paths.get("results", "2026"));
Files.copy(path, Paths.get("results", "final-backup.txt"), StandardCopyOption.REPLACE_EXISTING);
Files.delete(path); // throws NoSuchFileException, ... with a reason
```

:::

- **`Files.lines()`, `Files.walk()`, `Files.list()`** return streams.

::: details since Java 8

```java
try (Stream<String> games = Files.lines(path)) { // must be closed
  games.forEach(System.out::println);
}
```

:::

- **`Path.of()`, `Files.readString()`, `Files.writeString()`**.

::: details since Java 11

```java
Path path = Path.of("results", "final.txt");
Files.writeString(path, "21-19\n19-21\n21-17");
String result = Files.readString(path);
```

:::

## Concurrency

### Threads

- **`Thread` + `Runnable`**, and **`synchronized`** methods or blocks for mutual exclusion.

::: details since Java 1.0

```java
Thread court1 = new Thread(new Runnable() {
  public void run() {
    System.out.println("Court 1: love all, play");
  }
});
court1.start();
court1.join();

class Scoreboard {
  private int points;
  synchronized void winRally() { points++; } // one thread at a time
}
```

:::

- **`Thread.stop()`** kills a thread at an arbitrary point, releasing its locks and leaving objects inconsistent. Use interruption or a flag instead.
  - Deprecated since Java 1.2 → marked for removal since Java 18 → throws `UnsupportedOperationException` since Java 20 → removed since Java 26.

::: details since Java 1.0 to 26

```java
match.stop();      // removed: may stop in the middle of updating the score

match.interrupt(); // instead: the match thread checks and exits by itself
// in the match thread
while (!Thread.currentThread().isInterrupted()) {}
```

:::

- **`Thread.suspend()`, `resume()`** pause a thread while it still holds its locks, prone to deadlocks. Use `wait()` / `notify()` or `java.util.concurrent` locks instead.
  - Deprecated since Java 1.2 → marked for removal since Java 14 → throw `UnsupportedOperationException` since Java 20 → removed since Java 23.

::: details since Java 1.0 to 23

```java
match.suspend(); // removed: deadlocks if the match holds a lock that the resuming thread needs, ex. for a medical break
match.resume();  // removed
```

:::

- **`java.util.concurrent`**: `ExecutorService` thread pools, `Future`, `ConcurrentHashMap`, `AtomicInteger`, locks.

::: details since Java 5

```java
ExecutorService courts = Executors.newFixedThreadPool(4); // 4 courts
Future<String> result = courts.submit(new Callable<String>() {
  public String call() {
    return "21-19, 21-17";
  }
});
result.get(); // "21-19, 21-17", blocks until the match is done
courts.shutdown();
```

:::

- **`CompletableFuture`** composes asynchronous tasks.

::: details since Java 8

```java
CompletableFuture.supplyAsync(() -> playMatch())
    .thenApply(Match::winner)
    .thenAccept(System.out::println);
```

:::

- **`ExecutorService` is `AutoCloseable`**, so try-with-resources waits for its tasks.

::: details since Java 19

```java
try (ExecutorService courts = Executors.newFixedThreadPool(4)) {
  courts.submit(() -> System.out.println("match on court"));
} // close() waits for submitted matches
```

:::

- **`Thread.getId()`** is not final, so subclasses could override it; use `threadId()`.
  - Deprecated since Java 19.

::: details since Java 1.0

```java
Thread.currentThread().getId();    // deprecated
Thread.currentThread().threadId(); // since Java 19
```

:::

### Virtual Threads

- **Virtual threads** are lightweight threads managed by the JVM instead of the OS, so millions of blocking tasks can run with thread-per-task code.

::: details since Java 21

```java
Thread.startVirtualThread(() -> System.out.println("challenge: video review"));

try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
  IntStream.range(0, 10_000).forEach(court -> executor.submit(() -> {
    Thread.sleep(Duration.ofSeconds(1)); // waits for a live score: blocking is cheap, the carrier thread is released
    return court;
  }));
} // about 1 second in total, not 10,000
```

:::

- **Scoped values** share immutable data with called methods and child threads, a cheaper alternative to `ThreadLocal`.

::: details since Java 25

```java
static final ScopedValue<String> COURT = ScopedValue.newInstance();

ScopedValue.where(COURT, "Court 1").run(() -> System.out.println(COURT.get())); // "Court 1"
```

:::

### Java Memory Model

- **Java Memory Model** (JSR-133) defines **happens-before** rules that decide when one thread's writes are visible to another: unlocking a monitor, writing a `volatile` field and `Thread.start()` / `join()` all establish happens-before.
  - Without them, the compiler and CPU may reorder or cache writes, so other threads may see stale values.

::: details since Java 5

```java
class Scoreboard {
  int points;
  boolean updated;

  void umpire() {        // thread A
    points = 21;
    updated = true;
  }

  void display() {       // thread B
    if (updated) {
      System.out.println(points); // may print 0, or never see updated = true, without synchronization
    }
  }
}
```

:::

### volatile keyword

- **`volatile`** makes reads and writes of a field visible to all threads and not reordered (guaranteed by the memory model since Java 5), but does not make compound actions like `count++` atomic.

::: details since Java 1.0

```java
class Rally implements Runnable {
  private volatile boolean inPlay = true; // without volatile, the rally may never end

  public void run() {
    while (inPlay) {}
  }

  void callFault() {
    inPlay = false; // visible to the rally thread
  }
}

volatile int points;
points++; // not atomic: read + add + write, use AtomicInteger since Java 5
```

:::

## Cryptography

- **Java Cryptography Architecture (JCA)**: `MessageDigest`, `SecureRandom`, `KeyPairGenerator`, `Signature`.

::: details since Java 1.1

```java
byte[] hash = MessageDigest.getInstance("SHA-256") // detects a tampered match result
    .digest("saberLiou 21-19 21-17".getBytes("UTF-8"));

byte[] ticket = new byte[16];
new SecureRandom().nextBytes(ticket); // a ticket code: not java.util.Random for secrets
```

:::

- **`Base64`**.

::: details since Java 8

```java
Base64.getUrlEncoder().withoutPadding().encodeToString(ticket);
Base64.getDecoder().decode("c21hc2g="); // "smash" in bytes
```

:::

- **`HexFormat`**.

::: details since Java 17

```java
HexFormat.of().formatHex(hash); // 64 hex characters
```

:::

- **`SecurityManager`** sandboxed untrusted code like applets.
  - Deprecated and marked for removal since Java 17 → cannot be enabled since Java 24.

::: details since Java 1.0

```java
System.setSecurityManager(new SecurityManager()); // Java 24+: UnsupportedOperationException
```

:::

## Date and Time

- **`java.util.Date`** (and **`Calendar`**, since Java 1.1) are mutable and error-prone, ex. 0-based months.

::: details since Java 1.0

```java
Calendar calendar = Calendar.getInstance();
calendar.set(2026, 11, 14); // the final on December 14: months are 0-based
Date finalDay = calendar.getTime();
```

:::

- **`Date` constructors and getters by fields** like `new Date(year, month, day)`, `getYear()`; use `Calendar`, and later `java.time`.
  - Deprecated since Java 1.1.

::: details since Java 1.0

```java
Date finalDay = new Date(126, 11, 14); // deprecated: 2026-12-14, years from 1900 and 0-based months
finalDay.getYear();                    // deprecated: 126
```

:::

- **`java.time`** (JSR-310): immutable `LocalDate`, `LocalDateTime`, `ZonedDateTime`, `Instant`, `Duration`, `Period`, `DateTimeFormatter`.

::: details since Java 8

```java
LocalDate finalDay = LocalDate.of(2026, 12, 14); // months are 1-based
finalDay.plusDays(7);                            // returns a new object: 2026-12-21
finalDay.getDayOfWeek();                         // MONDAY

ZonedDateTime start = ZonedDateTime.now(ZoneId.of("Asia/Taipei"));
Instant instant = Instant.now();                 // UTC timestamp

Duration.between(matchStart, matchEnd).toMinutes();      // match duration
Period.between(birthday, LocalDate.now()).getYears();    // age, ex. for under-19 events

LocalDate.parse("2026/12/14", DateTimeFormatter.ofPattern("yyyy/MM/dd"));
```

:::

- **`Locale` constructors**; use `Locale.of()`.
  - Deprecated since Java 19.

::: details since Java 1.1

```java
new Locale("zh", "TW");  // deprecated
Locale.of("zh", "TW");   // since Java 19
Locale.TAIWAN;           // constant since Java 1.1
```

:::

## Networking

- **`java.net`**: `Socket`, `ServerSocket`, `URL`, `URLConnection`.

::: details since Java 1.0

```java
try (Socket socket = new Socket("scores.example.com", 80)) { // try-with-resources since Java 7
  socket.getOutputStream().write("GET /live HTTP/1.0\r\n\r\n".getBytes());
  socket.getInputStream().transferTo(System.out);            // since Java 9
}
```

:::

- **`HttpClient`** with HTTP/2, async requests and WebSocket.

::: details since Java 11

```java
HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://scores.example.com/matches/1"))
    .header("Accept", "application/json")
    .GET()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
response.statusCode();
response.body(); // ex. {"score": "21-19"}

client.sendAsync(request, HttpResponse.BodyHandlers.ofString())
    .thenApply(HttpResponse::body)
    .thenAccept(System.out::println);
```

:::

- **Simple Web Server** `jwebserver` serves static files for testing.

::: details since Java 18

```sh
jwebserver -p 8000 # serves the current directory, ex. a static scoreboard page
```

:::

- **`URL` constructors** do not validate or encode the URL; use `URI` and convert it.
  - Deprecated since Java 20.

::: details since Java 1.0

```java
new URL("https://scores.example.com/players/Jeffrey Liu");                // deprecated: accepted without encoding
URI.create("https://scores.example.com/players/Jeffrey%20Liu").toURL();   // URI since Java 1.4: validates the syntax
```

:::

## Regular Expressions

- **`java.util.regex`**: `Pattern` compiles once, `Matcher` matches; also `String.matches()`, `replaceAll()`, `split()`.
  - Backslashes must be escaped in string literals: `\\d` for `\d`.

::: details since Java 1.4

```java
Pattern pattern = Pattern.compile("(\\d{1,2})-(\\d{1,2})");
Matcher matcher = pattern.matcher("21-19");
if (matcher.matches()) {
  matcher.group(1);  // "21"
}

"21-19, 19-21, 21-17".replaceAll("\\d+", "#");  // "#-#, #-#, #-#"
"21-19, 19-21,21-17".split("\\s*,\\s*");        // [21-19, 19-21, 21-17]
```

:::

- **Named groups** `(?<name>...)`.

::: details since Java 7

```java
Matcher matcher = Pattern.compile("(?<winner>\\d{1,2})-(?<loser>\\d{1,2})").matcher("21-19");
if (matcher.matches()) {
  matcher.group("winner"); // "21"
}
```

:::

- **`Matcher.results()`** streams all matches.

::: details since Java 9

```java
Pattern.compile("\\d+").matcher("21-19, 21-17").results()
    .map(MatchResult::group)
    .collect(Collectors.toList()); // [21, 19, 21, 17]
```

:::

## Functional Programming

### Functional Interfaces

- **Functional interface**: an interface with one abstract method, marked by `@FunctionalInterface`, implemented by lambdas.
  - Built-in in `java.util.function`: `Function<T, R>`, `Supplier<T>`, `Consumer<T>`, `Predicate<T>`, `BiFunction<T, U, R>`, `UnaryOperator<T>`, and primitive versions like `IntPredicate`.

::: details since Java 8

```java
@FunctionalInterface
interface LineCall {
  boolean isIn(double x, double y); // meters from the center of the court
}

LineCall singles = (x, y) -> Math.abs(x) <= 5.18 / 2 && Math.abs(y) <= 13.40 / 2;

Function<String, Integer> parse = Integer::parseInt;
Supplier<Boolean> toss = () -> new Random().nextBoolean();
Consumer<String> announce = System.out::println;
Predicate<Integer> serveFromLeft = score -> score % 2 == 1;
```

:::

### High Order Functions

- **Higher-order functions** take or return functions, as functional interfaces.

::: details since Java 8

```java
Function<Integer, Function<Integer, Integer>> lead = a -> b -> a - b; // returns a function
lead.apply(21).apply(19); // 2

<T, R> List<R> mapAll(List<T> list, Function<T, R> f) { // takes a function
  List<R> result = new ArrayList<>();
  for (T t : list) result.add(f.apply(t));
  return result;
}

mapAll(Arrays.asList("saberLiou", "Jeffrey"), String::length); // [9, 7]
```

:::

### Functional Composition

- **`andThen()`, `compose()`** on `Function`, and **`and()`, `or()`, `negate()`** on `Predicate`.

::: details since Java 8

```java
Function<Integer, Integer> winRally = score -> score + 1;
Function<Integer, Integer> capAt30 = score -> Math.min(score, 30);

winRally.andThen(capAt30).apply(30); // 30: winRally first, then capped
winRally.compose(capAt30).apply(30); // 31: capAt30 first

Predicate<Score> reached21 = s -> s.server() >= 21;
Predicate<Score> leadsBy2 = s -> s.server() - s.receiver() >= 2;
Predicate<Score> reached30 = s -> s.server() == 30;
Predicate<Score> wonGame = reached21.and(leadsBy2).or(reached30);

wonGame.test(new Score(21, 19)); // true
wonGame.test(new Score(21, 20)); // false: deuce, needs a 2-point lead
wonGame.test(new Score(30, 29)); // true: the 30th point wins
```

:::

- **`Predicate.not()`**.

::: details since Java 11

```java
players.stream().filter(Predicate.not(Player::isInjured)).collect(Collectors.toList());
```

:::

### Stream API

- **Stream API**: lazy pipelines of intermediate operations (`filter`, `map`, `sorted`, ...) ended by a terminal operation (`collect`, `forEach`, `reduce`, ...); `parallelStream()` runs in parallel.

::: details since Java 8

```java
List<String> topSeeds = players.stream()
    .filter(p -> p.ranking() <= 8)
    .map(Player::name)
    .sorted()
    .collect(Collectors.toList());

Map<String, List<Player>> byCountry = players.stream()
    .collect(Collectors.groupingBy(Player::country));

int totalPoints = IntStream.of(21, 19, 21).sum(); // 61
```

:::

- **`takeWhile()`, `dropWhile()`, `Stream.iterate()` with a condition**.

::: details since Java 9

```java
Stream.of(3, 5, 12, 2).takeWhile(shots -> shots < 10); // 3, 5: rallies before the first long one
Stream.of(3, 5, 12, 2).dropWhile(shots -> shots < 10); // 12, 2
Stream.iterate(1, game -> game <= 3, game -> game + 1); // games 1, 2, 3
```

:::

- **`Collectors.teeing()`** combines two collectors.

::: details since Java 12

```java
double averagePoints = Stream.of(21, 19, 21).collect(Collectors.teeing(
    Collectors.summingInt(points -> points),
    Collectors.counting(),
    (sum, count) -> (double) sum / count)); // about 20.33 points per game
```

:::

- **`Stream.toList()`, `mapMulti()`**.

::: details since Java 16

```java
List<String> names = players.stream().map(Player::name).toList(); // unmodifiable, instead of collect(Collectors.toList())
```

:::

- **Stream gatherers** `gather()` for custom intermediate operations, ex. sliding windows.

::: details since Java 24

```java
List<String> winners = List.of("A", "A", "B", "B", "B"); // the winner of each rally

winners.stream().gather(Gatherers.windowFixed(2)).toList(); // [[A, A], [B, B], [B]]
winners.stream().gather(Gatherers.windowSliding(3))
    .anyMatch(w -> w.stream().distinct().count() == 1);   // true: 3 points in a row
```

:::
