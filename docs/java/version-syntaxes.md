---
description: Java syntaxes and standard APIs by roadmap.sh/java units, each marked with the Java version it became final
next: false
---

# Version Syntaxes

- Follows the units of [roadmap.sh/java](https://roadmap.sh/java); each point has an example titled with the Java version it became final (preview versions are not counted).
  - Major versions before Java 5 are written as `1.x` (ex. Java 1.2), the version scheme at that time.
- Deprecated syntaxes and APIs are titled with the version they were introduced (`since Java X to Y` once removed in Java Y), and list their lifecycle in the point: **deprecated** (still works, warns) → **marked for removal** (`@Deprecated(forRemoval = true)`, will be removed) → **removed** (no longer compiles).
- Units about libraries and tools rather than the language are left out: Dependency Injection, Build Tools, Web Frameworks, Database Access, Logging Frameworks and Testing.

## Learn the Basics

### Basic Syntax

- **`main` method** in a class is the entry point of a program.

::: details since Java 1.0

```java
// Hello.java: file name must match the public class name
public class Hello {
  public static void main(String[] args) {
    System.out.println("Hello, World!");
  }
}
```

:::

- **Compact source files and instance `main`** drop the class, `public`, `static` and `String[] args` for small programs.
  - `java.base` is imported automatically, and `IO` prints and reads the console.

::: details since Java 25

```java
// Hello.java
void main() {
  String name = IO.readln("Name: ");
  IO.println("Hello, " + name + "!");
}
```

:::

### Lifecycle of a Program

- **`javac` compiles** `.java` to bytecode `.class`, and **`java` runs** it on the JVM (class loading → bytecode verification → interpreting / JIT compiling → garbage collection).

::: details since Java 1.0

```sh
javac Hello.java # writes Hello.class
java Hello       # runs the class, not the file
```

:::

- **JShell** REPL runs snippets without a class.

::: details since Java 9

```sh
jshell
jshell> 1 + 1
$1 ==> 2
```

:::

- **Applets** run in a browser plug-in, extending `Applet` instead of having `main`.
  - Deprecated since Java 9 → marked for removal since Java 17 → removed since Java 26.

::: details since Java 1.0 to 26

```java
public class HelloApplet extends java.applet.Applet {
  public void paint(java.awt.Graphics g) {
    g.drawString("Hello, World!", 20, 20);
  }
}
```

:::

- **Single-file source launch** compiles in memory and runs without `javac`.

::: details since Java 11

```sh
java Hello.java # no .class file written
```

:::

- **Multi-file source launch** compiles other source files the launched file refers to.

::: details since Java 22

```sh
java Main.java # Main.java may use classes in other .java files of the same directory tree
```

:::

### Data Types

- **8 primitive types** (`byte`, `short`, `int`, `long`, `float`, `double`, `char`, `boolean`), with fixed sizes on every platform; everything else is a reference type.

::: details since Java 1.0

```java
int i = 42;
long l = 42L;
double d = 3.14;
float f = 3.14f;
char c = 'A';        // UTF-16 code unit
boolean b = true;
String s = "text";   // reference type
```

:::

- **Binary literals** `0b` and **underscores in numeric literals**.

::: details since Java 7

```java
int mask = 0b1010;
long million = 1_000_000L;
```

:::

- **`var`** infers the type of a local variable from its initializer.
  - Only for local variables, not for fields, parameters or return types.

::: details since Java 10

```java
var list = new ArrayList<String>(); // inferred as ArrayList<String>
var x;                              // error: cannot infer type without an initializer
```

:::

### Variables and Scopes

- Local variables are **block scoped**, must be assigned before use, and cannot shadow another local variable in an enclosing block.

::: details since Java 1.0

```java
int count = 0;
{
  int count = 1; // error: variable count is already defined
  int inner = 2;
}
inner++;         // error: cannot find symbol

int x;
x++;             // error: variable x might not have been initialized
```

:::

- Local variables captured by lambdas or anonymous classes must be **effectively final** (not reassigned), without writing `final`.

::: details since Java 8

```java
String prefix = "> ";
list.forEach(s -> System.out.println(prefix + s)); // prefix is effectively final
prefix = "# "; // makes the lambda above an error: prefix is no longer effectively final
```

:::

- **`_` as an identifier**.
  - Warns since Java 8 → removed as an identifier, a keyword (compile error) since Java 9 → reused as the unnamed variable since Java 22.

::: details since Java 1.0 to 9

```java
int _ = 1; // Java 8: warning, Java 9 to 21: error: as of release 9, '_' is a keyword; Java 22+: unnamed variable
```

:::

- **`var` in lambda parameters**, mainly to annotate them.

::: details since Java 11

```java
BiFunction<String, String, String> join = (@NonNull var a, @NonNull var b) -> a + b;
```

:::

- **Unnamed variables `_`** for variables that must be declared but are not used.

::: details since Java 22

```java
try {
  Integer.parseInt(input);
} catch (NumberFormatException _) {
  System.out.println("not a number");
}

for (var _ : list) {
  total++;
}
```

:::

### Type Casting

- **Widening** conversion is implicit, **narrowing** conversion needs an explicit cast and may lose data.

::: details since Java 1.0

```java
int i = 300;
long l = i;           // widening, implicit
byte b = (byte) i;    // narrowing, explicit: 44, overflowed
```

:::

- **Autoboxing / unboxing** converts between primitives and their wrapper classes automatically.

::: details since Java 5

```java
Integer boxed = 42;   // autoboxing
int unboxed = boxed;  // unboxing, NullPointerException if boxed is null
```

:::

- **Wrapper class constructors** like `new Integer(1)` always create a new object; use autoboxing or `valueOf()` (cached for small values).
  - Deprecated since Java 9 → marked for removal since Java 16.

::: details since Java 1.0

```java
Integer a = new Integer(1);  // deprecated
Integer b = Integer.valueOf(1); // since Java 5
Integer c = 1;               // since Java 5: autoboxing, calls valueOf()
```

:::

- **Pattern matching for `instanceof`** casts and binds to a variable in one step.

::: details since Java 16

```java
Object obj = "hello";
if (obj instanceof String s && !s.isEmpty()) {
  System.out.println(s.length());
}

// before Java 16
if (obj instanceof String) {
  String s = (String) obj;
  System.out.println(s.length());
}
```

:::

### Strings and Methods

- **`String` is immutable**; compare contents by `equals()`, not `==`.

::: details since Java 1.0

```java
String a = "hi";
String b = new String("hi");
a == b;        // false: different objects
a.equals(b);   // true
a.toUpperCase(); // returns a new String, a is still "hi"
```

:::

- **`StringBuilder`** builds strings without creating a new `String` on each append (unsynchronized `StringBuffer`).

::: details since Java 5

```java
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 3; i++) {
  sb.append(i).append(',');
}
sb.toString(); // "0,1,2,"
```

:::

- **`String.join()`** and **`chars()`**.

::: details since Java 8

```java
String.join("-", "a", "b", "c");       // "a-b-c"
"hello".chars().filter(c -> c == 'l').count(); // 2
```

:::

- **`isBlank()`, `strip()`, `lines()`, `repeat()`**.

::: details since Java 11

```java
"  ".isBlank();      // true
" hi ".strip();      // "hi", Unicode-aware unlike trim()
"ab".repeat(3);      // "ababab"
"a\nb".lines();      // Stream<String> of "a", "b"
```

:::

- **Text blocks `"""`** for multi-line strings, and **`formatted()`**.

::: details since Java 15

```java
String json = """
    {
      "name": "%s"
    }
    """.formatted("saber");
```

:::

### Math Operations

- **Integer division truncates**, `%` keeps the sign of the dividend, and **integer overflow wraps silently**.

::: details since Java 1.0

```java
7 / 2;                     // 3
-7 % 3;                    // -1
Integer.MAX_VALUE + 1;     // -2147483648: overflowed silently
0.1 + 0.2;                 // 0.30000000000000004
```

:::

- **`BigDecimal`** for exact decimal arithmetic, ex. money.

::: details since Java 1.1

```java
new BigDecimal("0.1").add(new BigDecimal("0.2")); // 0.3
new BigDecimal(0.1);                              // 0.1000000000000000055511151231257827...: use the String constructor
```

:::

- **`Math.addExact()`, `multiplyExact()`** throw on overflow, and **`Math.floorMod()`** returns a non-negative result for a positive divisor.

::: details since Java 8

```java
Math.addExact(Integer.MAX_VALUE, 1); // ArithmeticException
Math.floorMod(-7, 3);                // 2
```

:::

- **`strictfp`** forced IEEE 754 floating-point results on every platform.
  - Redundant since Java 17, warns when used, as all floating-point math is strict.

::: details since Java 1.2

```java
strictfp double area(double r) { // Java 17+: warning: as of release 17, all floating-point expressions are evaluated strictly
  return Math.PI * r * r;
}
```

:::

- **`Math.clamp()`** limits a value to a range.

::: details since Java 21

```java
Math.clamp(150, 0, 100); // 100
```

:::

### Arrays

- **Fixed length** with `length` field, elements initialized to default values (`0`, `false`, `null`).

::: details since Java 1.0

```java
int[] nums = new int[3];            // [0, 0, 0]
int[] primes = {2, 3, 5, 7};
int[][] grid = new int[2][3];       // array of arrays
primes.length;                      // 4: a field, not a method
System.out.println(primes);         // [I@1b6d3586: type and hash, not elements
```

:::

- **`java.util.Arrays`** utilities: `sort()`, `fill()`, `asList()`.

::: details since Java 1.2

```java
Arrays.sort(primes);
Arrays.fill(nums, -1);              // [-1, -1, -1]
List<String> list = Arrays.asList("a", "b"); // fixed-size list backed by the array
```

:::

- **`Arrays.toString()`** to print an array.

::: details since Java 5

```java
Arrays.toString(primes); // "[2, 3, 5, 7]"
```

:::

- **`Arrays.stream()`**.

::: details since Java 8

```java
Arrays.stream(primes).sum(); // 17
```

:::

### Conditionals

- **`if` / `else`**, ternary `? :`, and **`switch`** on integers and `char` with fall-through `case`.

::: details since Java 1.0

```java
String grade = score >= 60 ? "pass" : "fail";

switch (month) {
  case 12:
  case 1:
  case 2:
    System.out.println("winter");
    break;     // without break, falls through to the next case
  default:
    System.out.println("not winter");
}
```

:::

- **`switch` on `String`**.

::: details since Java 7

```java
switch (day) {
  case "SAT":
  case "SUN":
    System.out.println("weekend");
    break;
  default:
    System.out.println("weekday");
}
```

:::

- **Switch expressions** with `->` (no fall-through) and `yield`.

::: details since Java 14

```java
int length = switch (day) {
  case "SAT", "SUN" -> 0;
  case "WED" -> {
    System.out.println("midweek");
    yield 3;
  }
  default -> day.length();
};
```

:::

- **Pattern matching for `switch`**, with `when` guards and `case null`.

::: details since Java 21

```java
String describe(Object obj) {
  return switch (obj) {
    case null -> "null";
    case Integer i when i > 0 -> "positive int " + i;
    case Integer i -> "int " + i;
    case String s -> "string " + s;
    default -> "other";
  };
}
```

:::

### Loops

- **`for`, `while`, `do`-`while`**, and **labeled `break` / `continue`** to jump out of nested loops.

::: details since Java 1.0

```java
outer:
for (int i = 0; i < 3; i++) {
  for (int j = 0; j < 3; j++) {
    if (j == 2) continue outer;
    if (i == 2) break outer;
  }
}

do {
  line = reader.readLine();
} while (line != null);
```

:::

- **Enhanced `for`** over arrays and `Iterable`.

::: details since Java 5

```java
for (String name : names) {
  System.out.println(name);
}
```

:::

- **`forEach()`** with lambdas, and **`IntStream.range()`**.

::: details since Java 8

```java
names.forEach(System.out::println);
IntStream.range(0, 3).forEach(i -> System.out.println(i)); // 0, 1, 2
```

:::

## Object Oriented Programming

### Classes and Objects

- A **class** defines fields, constructors and methods; `new` creates an **object** on the heap.
  - Every class extends `Object`, and gets a default no-argument constructor if no constructor is declared.

::: details since Java 1.0

```java
public class Point {
  private int x;
  private int y;

  public Point(int x, int y) {
    this.x = x;
    this.y = y;
  }
}

Point p = new Point(1, 2);
```

:::

### Attributes and Methods

- **Fields** have default values; **methods** have a return type or `void`.

::: details since Java 1.0

```java
class Counter {
  int count; // 0 by default

  void increment() {
    count++;
  }

  int get() {
    return count;
  }
}
```

:::

- **Varargs** `Type...` accepts any number of arguments as an array.

::: details since Java 5

```java
int sum(int... nums) {
  int total = 0;
  for (int n : nums) total += n;
  return total;
}

sum(1, 2, 3); // 6
sum();        // 0
```

:::

### Access Specifiers

- From most to least visible: **`public`** → **`protected`** (package + subclasses) → **package-private** (no keyword) → **`private`** (the class only).

::: details since Java 1.0

```java
package com.example.shop;

public class Order {
  public String id;        // everywhere
  protected double total;  // com.example.shop + subclasses
  int items;               // com.example.shop only
  private String secret;   // Order only
}
```

:::

- **Module `exports`**: `public` types are visible outside a module only if their package is exported. See [Modules](#modules).

::: details since Java 9

```java
// module-info.java
module com.example.shop {
  exports com.example.shop;  // public types in com.example.shop.internal stay hidden
}
```

:::

### Static Keyword

- **`static`** members belong to the class, shared by all instances, accessed without an object.

::: details since Java 1.0

```java
class Config {
  static int instances = 0;
  static final String VERSION = "1.0"; // constant

  Config() {
    instances++;
  }

  static String describe() {
    return "v" + VERSION; // cannot access instance members here
  }
}

Config.describe();
```

:::

- **Static import** `import static` uses static members without the class name.

::: details since Java 5

```java
import static java.lang.Math.PI;

double area = PI * r * r;
```

:::

- **Static members in inner classes**.

::: details since Java 16

```java
class Outer {
  class Inner {
    static int created = 0; // error before Java 16
  }
}
```

:::

### Final Keyword

- **`final` variable** cannot be reassigned (the object it refers to can still be mutated); **`final` method** cannot be overridden; **`final` class** cannot be extended.

::: details since Java 1.0

```java
final List<String> names = new ArrayList<>();
names.add("a");            // ok: mutates the object
names = new ArrayList<>(); // error: cannot assign a value to final variable names

final class Money {}       // like String, cannot be extended
class Euro extends Money {} // error: cannot inherit from final Money
```

:::

- **Effectively final**: see [Variables and Scopes](#variables-and-scopes).

::: details since Java 8

```java
int base = 10;           // not declared final, but never reassigned
Function<Integer, Integer> add = x -> x + base;
```

:::

### Nested Classes

- **Static nested**, **inner** (bound to an outer instance), **local** (in a method) and **anonymous** classes.

::: details since Java 1.1

```java
class Outer {
  private int value = 1;

  static class StaticNested {}   // new Outer.StaticNested()

  class Inner {                  // outer.new Inner()
    int get() {
      return value;              // accesses the outer instance
    }
  }

  void method() {
    Runnable r = new Runnable() { // anonymous class
      @Override
      public void run() {
        System.out.println(value);
      }
    };
  }
}
```

:::

- **Local records, enums and interfaces**.

::: details since Java 16

```java
void method() {
  record Pair(int a, int b) {}
  enum Color { RED, GREEN }
  var pair = new Pair(1, 2);
}
```

:::

### Packages

- **`package`** groups classes by directory, and **`import`** uses them by simple name; `java.lang` is imported implicitly.

::: details since Java 1.0

```java
// src/com/example/app/Main.java
package com.example.app;

import java.util.List;
import java.util.*;           // all types in java.util, not its subpackages
```

:::

- **Module import declarations** `import module` import all packages exported by a module.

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
Point p = new Point(1, 2);
p = null; // the Point is unreachable, collectable by the GC at any later time
```

:::

- **`AutoCloseable` + try-with-resources** releases resources deterministically.

::: details since Java 7

```java
class Connection implements AutoCloseable {
  Connection() {
    System.out.println("open");
  }

  @Override
  public void close() {
    System.out.println("close");
  }
}

try (var conn = new Connection()) {
  System.out.println("use");
} // open → use → close, even if an exception is thrown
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
Cleaner cleaner = Cleaner.create();
cleaner.register(resource, () -> System.out.println("cleaned"));
```

:::

### Inheritance

- **`extends`** a single class, **`super`** calls the parent's constructor or methods.

::: details since Java 1.0

```java
class Person {
  String name;

  Person(String name) {
    this.name = name;
  }
}

class Employee extends Person {
  Employee(String name) {
    super(name); // must be the first statement before Java 25
  }
}
```

:::

- **Sealed classes** restrict which classes may extend them with `sealed` / `permits`, and subclasses declare `final`, `sealed` or `non-sealed`.

::: details since Java 17

```java
sealed class Vehicle permits Car, Truck {}
final class Car extends Vehicle {}
non-sealed class Truck extends Vehicle {}  // open again for extension
class Bike extends Vehicle {}             // error: not allowed in the sealed hierarchy
```

:::

- **Flexible constructor bodies** allow statements before `super(...)`, ex. validating arguments.

::: details since Java 25

```java
class Employee extends Person {
  Employee(String name, int age) {
    if (age < 18) throw new IllegalArgumentException("too young");
    super(name);
  }
}
```

:::

### Abstraction

- **`abstract` class** cannot be instantiated, and may have abstract methods for subclasses to implement, alongside fields and concrete methods.

::: details since Java 1.0

```java
abstract class Shape {
  abstract double area();

  String describe() {
    return "area = " + area();
  }
}

class Square extends Shape {
  double side = 2;

  @Override
  double area() {
    return side * side;
  }
}

new Shape();             // error: Shape is abstract
new Square().describe(); // "area = 4.0"
```

:::

### Encapsulation

- Hides fields with **`private`**, and exposes behavior through methods.

::: details since Java 1.0

```java
class Account {
  private double balance;

  public double getBalance() {
    return balance;
  }

  public void deposit(double amount) {
    if (amount <= 0) throw new IllegalArgumentException("amount must be positive");
    balance += amount;
  }
}
```

:::

- **Records** generate private final fields with accessors, for immutable data carriers. See [Record](#record).

::: details since Java 16

```java
record Money(String currency, long cents) {}

new Money("TWD", 100).cents(); // 100, no setter
```

:::

### Interfaces

- **`interface`** declares abstract methods; a class may **`implements`** multiple interfaces.

::: details since Java 1.0

```java
interface Flyable { void fly(); }
interface Swimmable { void swim(); }

class Duck implements Flyable, Swimmable {
  public void fly() {}
  public void swim() {}
}
```

:::

- **`default` and `static` methods** in interfaces.

::: details since Java 8

```java
interface Greeter {
  String name();

  default String greet() {
    return "Hello, " + name();
  }

  static Greeter of(String name) {
    return () -> name;
  }
}

Greeter.of("saber").greet(); // "Hello, saber"
```

:::

- **`private` methods** in interfaces.

::: details since Java 9

```java
interface Greeter {
  String name();

  default String greet() {
    return prefix() + name();
  }

  private String prefix() {
    return "Hello, ";
  }
}
```

:::

- **Sealed interfaces**.

::: details since Java 17

```java
sealed interface Shape permits Circle, Square {}
record Circle(double radius) implements Shape {}
record Square(double side) implements Shape {}
```

:::

### Method Chaining

- Methods **return `this`** (or a new object for immutable types), so calls chain in one expression, ex. builders.

::: details since Java 1.0

```java
class QueryBuilder {
  private final StringBuffer sql = new StringBuffer("SELECT * FROM users");

  QueryBuilder where(String condition) {
    sql.append(" WHERE ").append(condition); // StringBuffer chains too
    return this;
  }

  QueryBuilder limit(int n) {
    sql.append(" LIMIT ").append(n);
    return this;
  }

  String build() {
    return sql.toString();
  }
}

new QueryBuilder().where("age > 18").limit(10).build();
```

:::

### Enums

- **`enum`** is a class with a fixed set of instances, which may have fields, constructors and methods, and works in `switch`.
  - `values()`, `valueOf()`, `ordinal()`, and `EnumMap` / `EnumSet` for enum keys.

::: details since Java 5

```java
enum Planet {
  MERCURY(3.303e+23),
  EARTH(5.976e+24);

  private final double mass;

  Planet(double mass) {
    this.mass = mass;
  }

  double mass() {
    return mass;
  }
}

Planet.valueOf("EARTH").mass();
for (Planet p : Planet.values()) {}

switch (planet) {
  case MERCURY: System.out.println("closest"); break; // constant without Planet.
  case EARTH: System.out.println("home"); break;
}
```

:::

### Record

- **`record`** declares an immutable data class: private final fields, canonical constructor, accessors, `equals()`, `hashCode()` and `toString()` are generated.
  - **Compact constructor** validates or normalizes arguments without repeating the parameters.

::: details since Java 16

```java
record Point(int x, int y) {
  Point { // compact constructor
    if (x < 0 || y < 0) throw new IllegalArgumentException("negative");
  }
}

var p = new Point(1, 2);
p.x();                     // 1: accessor without `get`
p.equals(new Point(1, 2)); // true: compares fields
p.toString();              // "Point[x=1, y=2]"
```

:::

- **Record patterns** deconstruct records in `instanceof` and `switch`, nested as well.

::: details since Java 21

```java
if (obj instanceof Point(int x, int y)) {
  System.out.println(x + y);
}

double area(Shape shape) {
  return switch (shape) { // exhaustive over the sealed Shape: no default needed
    case Circle(double r) -> Math.PI * r * r;
    case Square(double s) -> s * s;
  };
}
```

:::

### Method Overloading / Overriding

- **Overloading**: same name, different parameter lists in one class, chosen at compile time. **Overriding**: a subclass redefines an inherited method with the same signature, chosen at runtime.

::: details since Java 1.0

```java
class Printer {
  void print(int n) {}
  void print(String s) {}  // overloading
}

class ColorPrinter extends Printer {
  void print(String s) {}  // overriding
}
```

:::

- **`@Override`** lets the compiler check the method really overrides, and **covariant return types** allow a more specific return type.

::: details since Java 5

```java
class Printer {
  Printer copy() {
    return new Printer();
  }
}

class ColorPrinter extends Printer {
  @Override
  ColorPrinter copy() {    // covariant return type
    return new ColorPrinter();
  }

  @Override
  void print(long n) {}    // error: method does not override a method from its superclass
}
```

:::

### Initializer Block

- **Static initializer** `static { }` runs once when the class is loaded.

::: details since Java 1.0

```java
class Codes {
  static final Map<String, Integer> CODES = new HashMap<>();

  static {
    CODES.put("OK", 200);
    CODES.put("NOT_FOUND", 404);
  }
}
```

:::

- **Instance initializer** `{ }` runs before the constructor body on every `new`, right after `super()`.

::: details since Java 1.1

```java
class Demo {
  {
    System.out.println("1. instance initializer");
  }

  Demo() {
    System.out.println("2. constructor");
  }
}
```

:::

### Static vs Dynamic Binding

- **Static binding** (compile time, by the declared type): overloaded, `static`, `private` and `final` methods, and fields. **Dynamic binding** (runtime, by the actual type): overridden instance methods.

::: details since Java 1.0

```java
class Animal {
  String name = "animal";
  static String kind() { return "animal"; }
  String sound() { return "..."; }
}

class Dog extends Animal {
  String name = "dog";
  static String kind() { return "dog"; } // hides, not overrides
  String sound() { return "woof"; }
}

Animal a = new Dog();
a.sound(); // "woof": dynamic binding
a.kind();  // "animal": static binding, should be written as Animal.kind()
a.name;    // "animal": fields are not polymorphic
```

:::

### Pass by Value / Pass by Reference

- Java is **always pass by value**: primitives pass a copy of the value, objects pass a copy of the reference.
  - A method can mutate the object through the copied reference, but reassigning the parameter does not affect the caller.

::: details since Java 1.0

```java
void reassign(StringBuffer sb) {
  sb = new StringBuffer("new"); // only the local copy of the reference changes
}

void mutate(StringBuffer sb) {
  sb.append("!");               // mutates the object the caller also refers to
}

StringBuffer sb = new StringBuffer("hi");
reassign(sb); // sb is still "hi"
mutate(sb);   // sb is now "hi!"
```

:::

## Exception Handling

- **Checked exceptions** (`Exception`) must be caught or declared by `throws`; **unchecked exceptions** (`RuntimeException`) and `Error` need not.

::: details since Java 1.0

```java
String read(String file) throws IOException { // checked: callers must handle it
  BufferedReader reader = new BufferedReader(new FileReader(file));
  try {
    return reader.readLine();
  } finally {
    reader.close();                           // always runs
  }
}

Integer.parseInt("x"); // unchecked NumberFormatException: no throws needed
```

:::

- **try-with-resources** closes `AutoCloseable` resources, and **multi-catch** `|` handles several exception types in one block.

::: details since Java 7

```java
try (var reader = Files.newBufferedReader(path)) {
  Integer.parseInt(reader.readLine());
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
Comparator<String> byLength = (a, b) -> Integer.compare(a.length(), b.length());
Comparator<String> byLength2 = Comparator.comparingInt(String::length); // method reference

Runnable task = () -> System.out.println("run");
Function<String, Integer> parse = Integer::parseInt; // static method
Supplier<List<String>> newList = ArrayList::new;     // constructor

// before Java 8: anonymous class
Runnable old = new Runnable() {
  @Override
  public void run() {
    System.out.println("run");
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
@interface Route {
  String value();
  String method() default "GET";
}

class Controller {
  @Route("/users")
  void list() {}
}

Controller.class.getDeclaredMethod("list").getAnnotation(Route.class).value(); // "/users"
```

:::

- **Repeatable annotations** and **type annotations** (on any use of a type).

::: details since Java 8

```java
@Repeatable(Schedules.class)
@interface Schedule { String cron(); }
@interface Schedules { Schedule[] value(); }

@Schedule(cron = "0 0 * * *")
@Schedule(cron = "0 12 * * *")
void report() {}

List<@NonNull String> names; // type annotation
```

:::

## Modules

- **Java Platform Module System**: `module-info.java` declares which modules it `requires` and which packages it `exports`; the JDK itself is split into modules.

::: details since Java 9

```java
// src/module-info.java
module com.example.app {
  requires java.net.http;           // dependency on another module
  exports com.example.app.api;      // only this package is visible to other modules
  opens com.example.app.model;      // allows deep reflection, ex. by JSON libraries
}
```

:::

## Optionals

- **`Optional<T>`** represents a return value that may be absent, instead of returning `null`.

::: details since Java 8

```java
Optional<User> findUser(String id) {
  return Optional.ofNullable(users.get(id));
}

String name = findUser("42")
    .map(User::name)
    .filter(n -> !n.isEmpty())
    .orElse("guest");
```

:::

- **`ifPresentOrElse()`, `or()`, `stream()`**.

::: details since Java 9

```java
findUser("42").ifPresentOrElse(
    u -> System.out.println(u.name()),
    () -> System.out.println("not found"));

findUser("42").or(() -> findUserInCache("42"));
```

:::

- **`orElseThrow()`** without arguments.

::: details since Java 10

```java
User user = findUser("42").orElseThrow(); // NoSuchElementException if empty, clearer than get()
```

:::

- **`isEmpty()`**.

::: details since Java 11

```java
if (findUser("42").isEmpty()) {
  System.out.println("not found");
}
```

:::

## Collections

### Array vs ArrayList

- **Array** has a fixed length and holds primitives; **`ArrayList`** resizes automatically and holds objects only.

::: details since Java 1.2

```java
int[] array = {1, 2, 3};
array[0] = 10;
array.length;

List list = new ArrayList(); // raw type before generics in Java 5
list.add(1);                 // objects only: 1 is autoboxed to Integer since Java 5
list.get(0);
list.size();
```

:::

- **`List.of()`** creates an unmodifiable list.

::: details since Java 9

```java
List<String> fixed = List.of("a", "b");
fixed.add("c"); // UnsupportedOperationException
```

:::

- **Sequenced collections**: `getFirst()`, `getLast()`, `reversed()` on `List`, `Deque`, `LinkedHashSet`, ...

::: details since Java 21

```java
list.getFirst(); // instead of list.get(0)
list.getLast();  // instead of list.get(list.size() - 1)
list.reversed(); // a reversed view
```

:::

### Set

- **`Set`** holds no duplicates: `HashSet` (unordered), `LinkedHashSet` (insertion order, since Java 1.4), `TreeSet` (sorted).

::: details since Java 1.2

```java
Set<String> tags = new HashSet<>(Arrays.asList("go", "java", "go"));
tags.size();           // 2
tags.contains("java"); // true, O(1) by hashCode() and equals()
new TreeSet<>(tags);   // [go, java]: sorted
```

:::

- **`Set.of()`**.

::: details since Java 9

```java
Set.of("a", "b"); // unmodifiable
Set.of("a", "a"); // IllegalArgumentException: duplicate element
```

:::

### Map

- **`Map`** maps keys to values: `HashMap`, `LinkedHashMap` (since Java 1.4), `TreeMap`.

::: details since Java 1.2

```java
Map<String, Integer> ages = new HashMap<>();
ages.put("saber", 30);
ages.get("saber");      // 30
ages.get("nobody");     // null
ages.containsKey("saber");
```

:::

- **`getOrDefault()`, `putIfAbsent()`, `computeIfAbsent()`, `merge()`, `forEach()`**.

::: details since Java 8

```java
Map<String, Integer> counts = new HashMap<>();
for (String word : words) {
  counts.merge(word, 1, Integer::sum);
}
counts.getOrDefault("java", 0);

Map<String, List<String>> groups = new HashMap<>();
groups.computeIfAbsent("a", k -> new ArrayList<>()).add("apple");

counts.forEach((k, v) -> System.out.println(k + "=" + v));
```

:::

- **`Map.of()`, `Map.entry()`**.

::: details since Java 9

```java
Map<String, Integer> codes = Map.of("OK", 200, "NOT_FOUND", 404); // unmodifiable, up to 10 pairs
Map.ofEntries(Map.entry("OK", 200), Map.entry("NOT_FOUND", 404));
```

:::

### Queue

- **`Queue`** for first-in-first-out: `offer()`, `poll()`, `peek()` return special values, while `add()`, `remove()`, `element()` throw; **`PriorityQueue`** polls the smallest element first.

::: details since Java 5

```java
Queue<String> queue = new LinkedList<>();
queue.offer("a");
queue.offer("b");
queue.poll();   // "a"
queue.poll();   // "b"
queue.poll();   // null: empty

Queue<Integer> pq = new PriorityQueue<>(Arrays.asList(5, 1, 3));
pq.poll();      // 1
Queue<Integer> maxFirst = new PriorityQueue<>(10, Collections.reverseOrder());
```

:::

### Stack

- **`Stack`** is a legacy synchronized class extending `Vector`; use `Deque` as a stack instead. See [Dequeue](#dequeue).

::: details since Java 1.0

```java
Stack stack = new Stack();
stack.push("a");
stack.push("b");
stack.peek(); // "b"
stack.pop();  // "b"
```

:::

### Dequeue

- **`Deque`** (double-ended queue) adds and removes at both ends, as a queue or a stack; **`ArrayDeque`** is faster than `Stack` and `LinkedList`.

::: details since Java 6

```java
Deque<String> deque = new ArrayDeque<>();
deque.offerFirst("b");
deque.offerFirst("a");
deque.offerLast("c"); // [a, b, c]
deque.pollFirst();    // "a"
deque.pollLast();     // "c"

Deque<Integer> stack = new ArrayDeque<>(); // as a stack
stack.push(1);
stack.push(2);
stack.pop(); // 2
```

:::

### Iterator

- **`Iterator`** traverses a collection with `hasNext()` / `next()`, and is the only safe way to `remove()` while iterating.

::: details since Java 1.2

```java
Iterator it = nums.iterator();
while (it.hasNext()) {
  if (((Integer) it.next()) % 2 == 0) it.remove(); // ok
}
```

:::

- **`Iterable`** enables the enhanced `for` on custom types; removing in it throws.

::: details since Java 5

```java
for (Integer n : nums) {
  if (n % 2 == 0) nums.remove(n); // ConcurrentModificationException
}
```

:::

- **`removeIf()`**.

::: details since Java 8

```java
nums.removeIf(n -> n % 2 == 0);
```

:::

### Generic Collections

- **Generics** `<T>` check element types at compile time instead of casting from `Object`; type arguments are erased at runtime.
  - **Wildcards**: `? extends T` to read (producer), `? super T` to write (consumer).

::: details since Java 5

```java
List raw = new ArrayList();            // before Java 5: raw type
raw.add("a");
String s = (String) raw.get(0);        // cast required, ClassCastException at runtime if wrong

List<String> names = new ArrayList<String>();
names.add(1);                          // error at compile time

double sum(List<? extends Number> nums) { // accepts List<Integer>, List<Double>, ...
  double total = 0;
  for (Number n : nums) total += n.doubleValue();
  return total;
}

<T extends Comparable<T>> T max(List<T> list) { // generic method with a bound
  return Collections.max(list);
}
```

:::

- **Diamond operator `<>`** infers type arguments of the constructor.

::: details since Java 7

```java
List<String> names = new ArrayList<>();
Map<String, List<Integer>> map = new HashMap<>();
```

:::

## I/O Operations

- **`java.io` streams**: byte streams (`InputStream` / `OutputStream`) and character streams (`Reader` / `Writer`, since Java 1.1), wrapped by buffered decorators.

::: details since Java 1.0

```java
BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));
String line = reader.readLine();
```

:::

- **`BufferedReader.lines()`**.

::: details since Java 8

```java
try (var reader = new BufferedReader(new FileReader("in.txt"))) {
  reader.lines().filter(l -> !l.isEmpty()).forEach(System.out::println);
}
```

:::

- **`InputStream.readAllBytes()`, `transferTo()`**.

::: details since Java 9

```java
try (var in = new FileInputStream("in.bin"); var out = new FileOutputStream("out.bin")) {
  in.transferTo(out); // copies all bytes
}
```

:::

- **`Runtime.exec(String)`** splits the command line by spaces, breaking arguments with spaces; use `exec(String[])` or `ProcessBuilder` (since Java 5).
  - Deprecated since Java 18.

::: details since Java 1.0

```java
Runtime.getRuntime().exec("ls my folder");                   // deprecated: runs `ls` with "my" and "folder"
new ProcessBuilder("ls", "my folder").inheritIO().start();   // since Java 5
```

:::

## File Operations

- **`java.io.File`** for paths and file metadata.

::: details since Java 1.0

```java
File file = new File("docs/notes.txt");
file.exists();
file.delete(); // returns false on failure, without a reason
```

:::

- **NIO.2 `Path` and `Files`** with better errors, symbolic links and file attributes.

::: details since Java 7

```java
Path path = Paths.get("docs", "notes.txt");
List<String> lines = Files.readAllLines(path, StandardCharsets.UTF_8);
Files.createDirectories(Paths.get("a", "b"));
Files.copy(path, Paths.get("backup.txt"), StandardCopyOption.REPLACE_EXISTING);
Files.delete(path); // throws NoSuchFileException, ... with a reason
```

:::

- **`Files.lines()`, `Files.walk()`, `Files.list()`** return streams.

::: details since Java 8

```java
try (Stream<String> stream = Files.lines(path)) { // must be closed
  stream.forEach(System.out::println);
}
```

:::

- **`Path.of()`, `Files.readString()`, `Files.writeString()`**.

::: details since Java 11

```java
Path path = Path.of("docs", "notes.txt");
Files.writeString(path, "hello\nworld");
String content = Files.readString(path);
```

:::

## Concurrency

### Threads

- **`Thread` + `Runnable`**, and **`synchronized`** methods or blocks for mutual exclusion.

::: details since Java 1.0

```java
Thread t = new Thread(new Runnable() {
  public void run() {
    System.out.println("in thread");
  }
});
t.start();
t.join();

class Counter {
  private int count;
  synchronized void increment() { count++; } // one thread at a time
}
```

:::

- **`Thread.stop()`** kills a thread at an arbitrary point, releasing its locks and leaving objects inconsistent. Use interruption or a flag instead.
  - Deprecated since Java 1.2 → marked for removal since Java 18 → throws `UnsupportedOperationException` since Java 20 → removed since Java 26.

::: details since Java 1.0 to 26

```java
worker.stop();      // removed

worker.interrupt(); // instead: the worker checks and exits by itself
// in the worker
while (!Thread.currentThread().isInterrupted()) {}
```

:::

- **`Thread.suspend()`, `resume()`** pause a thread while it still holds its locks, prone to deadlocks. Use `wait()` / `notify()` or `java.util.concurrent` locks instead.
  - Deprecated since Java 1.2 → marked for removal since Java 14 → throw `UnsupportedOperationException` since Java 20 → removed since Java 23.

::: details since Java 1.0 to 23

```java
worker.suspend(); // removed: deadlocks if worker holds a lock that the resuming thread needs
worker.resume();  // removed
```

:::

- **`java.util.concurrent`**: `ExecutorService` thread pools, `Future`, `ConcurrentHashMap`, `AtomicInteger`, locks.

::: details since Java 5

```java
ExecutorService pool = Executors.newFixedThreadPool(4);
Future<Integer> future = pool.submit(new Callable<Integer>() {
  public Integer call() {
    return 1 + 1;
  }
});
future.get(); // 2, blocks until done
pool.shutdown();
```

:::

- **`CompletableFuture`** composes asynchronous tasks.

::: details since Java 8

```java
CompletableFuture.supplyAsync(() -> fetchUser())
    .thenApply(User::name)
    .thenAccept(System.out::println);
```

:::

- **`ExecutorService` is `AutoCloseable`**, so try-with-resources waits for its tasks.

::: details since Java 19

```java
try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
  pool.submit(() -> System.out.println("task"));
} // close() waits for submitted tasks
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
Thread.startVirtualThread(() -> System.out.println("virtual"));

try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
  IntStream.range(0, 10_000).forEach(i -> executor.submit(() -> {
    Thread.sleep(Duration.ofSeconds(1)); // blocking is cheap: the carrier thread is released
    return i;
  }));
} // about 1 second in total, not 10,000
```

:::

- **Scoped values** share immutable data with called methods and child threads, a cheaper alternative to `ThreadLocal`.

::: details since Java 25

```java
static final ScopedValue<String> USER = ScopedValue.newInstance();

ScopedValue.where(USER, "saber").run(() -> System.out.println(USER.get())); // "saber"
```

:::

### Java Memory Model

- **Java Memory Model** (JSR-133) defines **happens-before** rules that decide when one thread's writes are visible to another: unlocking a monitor, writing a `volatile` field and `Thread.start()` / `join()` all establish happens-before.
  - Without them, the compiler and CPU may reorder or cache writes, so other threads may see stale values.

::: details since Java 5

```java
class Holder {
  int value;
  boolean ready;

  void writer() {        // thread A
    value = 42;
    ready = true;
  }

  void reader() {        // thread B
    if (ready) {
      System.out.println(value); // may print 0, or never see ready = true, without synchronization
    }
  }
}
```

:::

### volatile keyword

- **`volatile`** makes reads and writes of a field visible to all threads and not reordered (guaranteed by the memory model since Java 5), but does not make compound actions like `count++` atomic.

::: details since Java 1.0

```java
class Worker implements Runnable {
  private volatile boolean running = true; // without volatile, the loop may never stop

  public void run() {
    while (running) {}
  }

  void stop() {
    running = false; // visible to the worker thread
  }
}

volatile int count;
count++; // not atomic: read + add + write, use AtomicInteger since Java 5
```

:::

## Cryptography

- **Java Cryptography Architecture (JCA)**: `MessageDigest`, `SecureRandom`, `KeyPairGenerator`, `Signature`.

::: details since Java 1.1

```java
byte[] hash = MessageDigest.getInstance("SHA-256").digest("hello".getBytes("UTF-8"));

byte[] token = new byte[16];
new SecureRandom().nextBytes(token); // not java.util.Random for secrets
```

:::

- **`Base64`**.

::: details since Java 8

```java
Base64.getUrlEncoder().withoutPadding().encodeToString(token);
Base64.getDecoder().decode("aGVsbG8="); // "hello" in bytes
```

:::

- **`HexFormat`**.

::: details since Java 17

```java
HexFormat.of().formatHex(hash); // "2cf24dba..."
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
calendar.set(2026, 11, 1); // December: months are 0-based
Date date = calendar.getTime();
```

:::

- **`Date` constructors and getters by fields** like `new Date(year, month, day)`, `getYear()`; use `Calendar`, and later `java.time`.
  - Deprecated since Java 1.1.

::: details since Java 1.0

```java
Date date = new Date(126, 11, 1); // deprecated: 2026-12-01, years from 1900 and 0-based months
date.getYear();                   // deprecated: 126
```

:::

- **`java.time`** (JSR-310): immutable `LocalDate`, `LocalDateTime`, `ZonedDateTime`, `Instant`, `Duration`, `Period`, `DateTimeFormatter`.

::: details since Java 8

```java
LocalDate date = LocalDate.of(2026, 12, 1); // months are 1-based
date.plusDays(30);                          // returns a new object: 2026-12-31
date.getDayOfWeek();                        // TUESDAY

ZonedDateTime now = ZonedDateTime.now(ZoneId.of("Asia/Taipei"));
Instant instant = Instant.now();            // UTC timestamp

Duration.between(start, end).toMillis();               // time-based amount
Period.between(birthday, LocalDate.now()).getYears();  // date-based amount

LocalDate.parse("2026/12/01", DateTimeFormatter.ofPattern("yyyy/MM/dd"));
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
try (Socket socket = new Socket("example.com", 80)) { // try-with-resources since Java 7
  socket.getOutputStream().write("GET / HTTP/1.0\r\n\r\n".getBytes());
  socket.getInputStream().transferTo(System.out);    // since Java 9
}
```

:::

- **`HttpClient`** with HTTP/2, async requests and WebSocket.

::: details since Java 11

```java
HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder(URI.create("https://example.com"))
    .header("Accept", "application/json")
    .GET()
    .build();

HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
response.statusCode();
response.body();

client.sendAsync(request, HttpResponse.BodyHandlers.ofString())
    .thenApply(HttpResponse::body)
    .thenAccept(System.out::println);
```

:::

- **Simple Web Server** `jwebserver` serves static files for testing.

::: details since Java 18

```sh
jwebserver -p 8000 # serves the current directory
```

:::

- **`URL` constructors** do not validate or encode the URL; use `URI` and convert it.
  - Deprecated since Java 20.

::: details since Java 1.0

```java
new URL("https://example.com/a b");                 // deprecated: accepted without encoding
URI.create("https://example.com/a%20b").toURL();    // URI since Java 1.4: validates the syntax
```

:::

## Regular Expressions

- **`java.util.regex`**: `Pattern` compiles once, `Matcher` matches; also `String.matches()`, `replaceAll()`, `split()`.
  - Backslashes must be escaped in string literals: `\\d` for `\d`.

::: details since Java 1.4

```java
Pattern pattern = Pattern.compile("(\\d{4})-(\\d{2})");
Matcher matcher = pattern.matcher("2026-12");
if (matcher.matches()) {
  matcher.group(1);  // "2026"
}

"a1b22c333".replaceAll("\\d+", "#");  // "a#b#c#"
"a, b,c".split("\\s*,\\s*");          // [a, b, c]
```

:::

- **Named groups** `(?<name>...)`.

::: details since Java 7

```java
Matcher matcher = Pattern.compile("(?<year>\\d{4})-(?<month>\\d{2})").matcher("2026-12");
if (matcher.matches()) {
  matcher.group("year"); // "2026"
}
```

:::

- **`Matcher.results()`** streams all matches.

::: details since Java 9

```java
Pattern.compile("\\d+").matcher("a1b22").results()
    .map(MatchResult::group)
    .collect(Collectors.toList()); // [1, 22]
```

:::

## Functional Programming

### Functional Interfaces

- **Functional interface**: an interface with one abstract method, marked by `@FunctionalInterface`, implemented by lambdas.
  - Built-in in `java.util.function`: `Function<T, R>`, `Supplier<T>`, `Consumer<T>`, `Predicate<T>`, `BiFunction<T, U, R>`, `UnaryOperator<T>`, and primitive versions like `IntPredicate`.

::: details since Java 8

```java
@FunctionalInterface
interface Validator<T> {
  boolean validate(T value);
}

Validator<String> notEmpty = s -> !s.isEmpty();

Function<String, Integer> length = String::length;
Supplier<Double> random = Math::random;
Consumer<String> print = System.out::println;
Predicate<Integer> isEven = n -> n % 2 == 0;
```

:::

### High Order Functions

- **Higher-order functions** take or return functions, as functional interfaces.

::: details since Java 8

```java
Function<Integer, Function<Integer, Integer>> adder = a -> b -> a + b; // returns a function
adder.apply(1).apply(2); // 3

<T, R> List<R> mapAll(List<T> list, Function<T, R> f) { // takes a function
  List<R> result = new ArrayList<>();
  for (T t : list) result.add(f.apply(t));
  return result;
}

mapAll(Arrays.asList("a", "bb"), String::length); // [1, 2]
```

:::

### Functional Composition

- **`andThen()`, `compose()`** on `Function`, and **`and()`, `or()`, `negate()`** on `Predicate`.

::: details since Java 8

```java
Function<Integer, Integer> doubleIt = x -> x * 2;
Function<Integer, Integer> plusOne = x -> x + 1;

doubleIt.andThen(plusOne).apply(3); // 7: doubleIt first
doubleIt.compose(plusOne).apply(3); // 8: plusOne first

Predicate<String> isLong = s -> s.length() > 3;
Predicate<String> startsWithA = s -> s.startsWith("a");
isLong.and(startsWithA).test("apple"); // true
```

:::

- **`Predicate.not()`**.

::: details since Java 11

```java
names.stream().filter(Predicate.not(String::isBlank)).collect(Collectors.toList());
```

:::

### Stream API

- **Stream API**: lazy pipelines of intermediate operations (`filter`, `map`, `sorted`, ...) ended by a terminal operation (`collect`, `forEach`, `reduce`, ...); `parallelStream()` runs in parallel.

::: details since Java 8

```java
List<String> names = users.stream()
    .filter(u -> u.age() >= 18)
    .map(User::name)
    .sorted()
    .collect(Collectors.toList());

Map<String, List<User>> byCity = users.stream()
    .collect(Collectors.groupingBy(User::city));

int total = IntStream.rangeClosed(1, 100).sum(); // 5050
```

:::

- **`takeWhile()`, `dropWhile()`, `Stream.iterate()` with a condition**.

::: details since Java 9

```java
Stream.of(1, 2, 5, 1).takeWhile(n -> n < 3);  // 1, 2
Stream.of(1, 2, 5, 1).dropWhile(n -> n < 3);  // 5, 1
Stream.iterate(1, n -> n < 100, n -> n * 2);  // 1, 2, 4, ..., 64
```

:::

- **`Collectors.teeing()`** combines two collectors.

::: details since Java 12

```java
double average = Stream.of(1, 2, 3).collect(Collectors.teeing(
    Collectors.summingInt(n -> n),
    Collectors.counting(),
    (sum, count) -> (double) sum / count)); // 2.0
```

:::

- **`Stream.toList()`, `mapMulti()`**.

::: details since Java 16

```java
List<String> names = users.stream().map(User::name).toList(); // unmodifiable, instead of collect(Collectors.toList())
```

:::

- **Stream gatherers** `gather()` for custom intermediate operations, ex. sliding windows.

::: details since Java 24

```java
Stream.of(1, 2, 3, 4, 5).gather(Gatherers.windowFixed(2)).toList();   // [[1, 2], [3, 4], [5]]
Stream.of(1, 2, 3, 4).gather(Gatherers.windowSliding(2)).toList();    // [[1, 2], [2, 3], [3, 4]]
```

:::
