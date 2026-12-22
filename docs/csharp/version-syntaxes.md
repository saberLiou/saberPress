---
description: C# syntaxes and standard APIs by topic, each marked with the C# version it became stable
next: false
---

# Version Syntaxes

- Each point has an example titled with the C# version it became stable (preview features are not counted).
  - Each C# version ships with a .NET version: C# 8 (.NET Core 3.0), 9 (.NET 5), 10 (.NET 6), 11 (.NET 7), 12 (.NET 8), 13 (.NET 9), 14 (.NET 10) and 15 (.NET 11).
  - APIs of the .NET libraries rather than the language are titled with the .NET version they first shipped in, ex. `since .NET 6`.
- Obsolete APIs list their lifecycle in the point: **obsolete** (`[Obsolete]`, warns) → **obsolete as error** (no longer compiles) → **removed** (throws or is gone).
- Libraries and tools rather than the language are left out: build tools (the `dotnet` CLI and MSBuild), coding style, native interoperability, performance engineering, the Roslyn SDK and frameworks such as ASP.NET Core and Entity Framework Core.
- Examples follow badminton rules:
  - **Rally point scoring**: every rally scores a point; a game is won at 21 points with a 2-point lead, or by the side reaching 30 first (at 29-29); a match is the best of 3 games.
  - **Service court**: the server serves from the right service court when their score is even, and from the left when it is odd.

## Program Structure

- **`Main` method** in a class is the entry point of a program.

::: details since C# 1.0

```csharp
// Program.cs
using System;

class Program
{
    static void Main(string[] args)
    {
        Console.WriteLine("Love all, play!"); // the umpire's call to start a match
    }
}
```

:::

- **Top-level statements** drop the class and `Main`; `args` and `await` are still available.
  - Only one file in a project can have them.

::: details since C# 9

```csharp
// Program.cs
Console.WriteLine("Love all, play!");
return 0; // optional exit code
```

:::

- **`global using`** imports a namespace into every file of the project; **implicit usings** (`<ImplicitUsings>enable</ImplicitUsings>`, since .NET 6) add the common ones, ex. `System`, `System.IO` and `System.Linq`.

::: details since C# 10

```csharp
// GlobalUsings.cs
global using System.Text;
```

:::

- **File-based apps** run a single `.cs` file without a project file; `#:` directives add packages and settings.

::: details since C# 14

```csharp
#!/usr/bin/env dotnet
#:package Humanizer@2.14.1
using Humanizer;

Console.WriteLine(21.ToWords()); // twenty-one
```

Save it as `match.cs`, then run it:

```sh
dotnet run match.cs              # no .csproj needed
chmod +x match.cs && ./match.cs  # runs through the shebang on Unix
```

:::

## Type System

### Built-in Types

- **Value types** (`int`, `long`, `double`, `decimal`, `bool`, `char`, structs and enums) hold their data; **reference types** (`string`, `object`, classes, arrays and delegates) point to it; the keywords are aliases of `System` types.

::: details since C# 1.0

```csharp
int score = 21;               // System.Int32
long totalRallies = 1520L;
double courtLength = 13.40;   // meters
float shuttleWeight = 5.05f;  // grams
decimal courtFee = 12.50m;    // exact decimal, for money
char serviceCourt = 'R';
bool isLet = false;
string player = "saberLiou";  // reference type
object boxed = score;         // boxing: copies the int into an object on the heap
```

:::

- **Binary literals** `0b` and **digit separators** `_`.

::: details since C# 7.0

```csharp
int feathers = 0b1_0000;      // 16 feathers on a shuttlecock
long viewers = 1_000_000;
```

:::

- **`var`** infers the type of a local variable from its initializer.

::: details since C# 3.0

```csharp
var players = new List<string>(); // List<string>
var score;                        // error: implicitly-typed variables must be initialized
```

:::

- **`default` literal** infers the default value from the target type.

::: details since C# 7.1

```csharp
int score = default;      // 0
string? winner = default; // null
```

:::

- **Target-typed `new`** omits the type when the target is known.

::: details since C# 9

```csharp
List<string> players = new();
Dictionary<string, int> scores = new() { ["saberLiou"] = 21 };
```

:::

### Value and Reference Types

- **Assigning** a value type copies the value, and a reference type copies the reference to the same object.

::: details since C# 1.0

```csharp
struct Score { public int Server; public int Receiver; }
class Player { public string Name = ""; }

var a = new Score { Server = 21 };
var b = a;
b.Server = 0;       // a.Server is still 21: copied

var p = new Player { Name = "saberLiou" };
var q = p;
q.Name = "rival";   // p.Name is also "rival": the same object
```

:::

### Tuples

- **Tuples** group values with optional element names, and **deconstruction** splits them into variables.

::: details since C# 7.0

```csharp
(int Server, int Receiver) score = (21, 19);
score.Server;                  // 21
var (server, receiver) = score;

(string Name, int Points) Leader() => ("saberLiou", 21);
var (name, _) = Leader();      // `_` discards a value
```

:::

- **Inferred tuple element names** from variable names.

::: details since C# 7.1

```csharp
var server = 21;
var receiver = 19;
var score = (server, receiver);
score.server;                  // 21, before: score.Item1
```

:::

- **Tuple equality** `==` and `!=` compare tuples element by element.

::: details since C# 7.3

```csharp
(21, 19) == (score.Server, score.Receiver); // true
```

:::

### Records

- **`record`** (a class) generates value equality, `ToString`, deconstruction and init-only properties from a positional declaration; **`with`** makes a modified copy.

::: details since C# 9

```csharp
public record Player(string Name, int Ranking);

var player = new Player("saberLiou", 1);
var promoted = player with { Ranking = 0 }; // nondestructive copy
player == new Player("saberLiou", 1);       // true: value equality
Console.WriteLine(player);                  // Player { Name = saberLiou, Ranking = 1 }
```

:::

- **`record struct`** for value-type records: `record` generates members on top of `class` (the default) or `struct`, and `readonly` makes the struct immutable.
  - Positional properties of a `record struct` are settable, unlike `init` ones of a `record class`.

::: details since C# 10

```csharp
public record struct Score(int Server, int Receiver);   // get; set;
public readonly record struct Point(double X, double Y); // init

var deuce = new Score(20, 20);
deuce.Server = 21;                  // OK
var serve = new Point(1.98, 0);     // short service line, meters
serve.X = 0;                        // error: init-only
var moved = serve with { X = 0 };   // a modified copy instead
```

:::

### Structs

- **`readonly struct`** has only read-only fields; **`ref struct`** lives only on the stack, so it can hold a `Span<T>` but cannot be boxed or stored in a class.

::: details since C# 7.2

```csharp
public readonly struct Score
{
    public Score(int server, int receiver) => (Server, Receiver) = (server, receiver);
    public int Server { get; }
    public int Receiver { get; }
}

public ref struct RallyParser
{
    public ReadOnlySpan<char> Text;
}
```

:::

### Enums

- **`enum`** names integer constants; **`[Flags]`** marks one whose power-of-two values can be combined with `|`.

::: details since C# 1.0

```csharp
enum ServiceCourt { Right, Left }   // 0, 1
var court = (ServiceCourt)(19 % 2); // Left

[Flags]
enum Fault { None = 0, Service = 1, Net = 2, Foot = 4 }
var faults = Fault.Net | Fault.Foot;
faults.HasFlag(Fault.Net);          // true
```

:::

### Anonymous Types

- **Anonymous types** `new { ... }` have read-only properties and value equality, ex. for LINQ results.
  - `with` on anonymous types since C# 10.

::: details since C# 3.0

```csharp
var score = new { Player = "saberLiou", Points = 21 };
score.Points;                                       // 21
score == new { Player = "saberLiou", Points = 21 }; // false: == compares references
score.Equals(new { Player = "saberLiou", Points = 21 }); // true
```

:::

### Union Types

- **`union`** declares a value that is one of several case types, with implicit conversions from each case and exhaustive `switch`.

::: details since C# 15

```csharp
public record Serve(string Side);
public record Smash(int SpeedKmh);
public record Drop(double HeightCm);
public union Shot(Serve, Smash, Drop);

Shot shot = new Smash(400);       // implicit conversion from a case type
string call = shot switch
{
    Serve s => $"serve from the {s.Side}",
    Smash m => $"smash at {m.SpeedKmh} km/h",
    Drop d => $"drop {d.HeightCm} cm over the net",
};                                // exhaustive: no default arm needed
```

:::

### Equality

- **`==`** and **`Equals`** compare classes by reference by default (`string` by value); structs get a by-value `Equals` but no `==`.
  - For value equality, override `Equals` and `GetHashCode` together, or use records.

::: details since C# 1.0

```csharp
var a = new Player { Name = "saberLiou" };
var b = new Player { Name = "saberLiou" };
a == b;                                        // false: different objects
a.Equals(b);                                   // false: also by reference
"saberLiou" == string.Concat("saber", "Liou"); // true: string overloads ==

new Score(21, 19).Equals(new Score(21, 19));   // true: struct fields compared
new Score(21, 19) == new Score(21, 19);        // error: no == for structs
```

:::

### Choosing a Type

- **Pick by** value or reference semantics, identity or value equality, and whether the type needs a name.

::: details since C# 10

```csharp
                     // semantics  ==           mutable       inheritance   use
(int, int) tuple;    // value      by elements  yes           no            unnamed, local
record Player;       // reference  by values    init, `with`  records only  data
record struct Score; // value      by values    yes           no            + readonly: immutable
struct Point;        // value      no ==        yes           no            small, copied
enum ServiceCourt;   // value      by number    no            no            fixed options
class Match;         // reference  by identity  yes           yes           state and behavior
```

:::

## Null Safety

- **Nullable value types** `T?` add `null` to a value type; **`??`** gives a fallback for `null`.

::: details since C# 2.0

```csharp
int? winnerScore = null;
winnerScore.HasValue;        // false
int points = winnerScore ?? 0;
```

:::

- **Null-conditional operators** `?.` and `?[]` return `null` instead of throwing `NullReferenceException`.

::: details since C# 6

```csharp
string? umpire = match?.Umpire?.Name; // null if match or Umpire is null
int? first = scores?[0];
```

:::

- **`??=`** assigns only when the left side is `null`.

::: details since C# 8

```csharp
winner ??= "undecided";
```

:::

- **Nullable reference types**: with `<Nullable>enable</Nullable>` or `#nullable enable`, `string` must not be `null` and `string?` may be; the compiler warns on possible `null` dereferences, and **`!`** suppresses a warning.

::: details since C# 8

```csharp
#nullable enable
string player = null;     // warning: converting null to non-nullable type
string? winner = null;
winner.Length;            // warning: dereference of a possibly null reference
winner!.Length;           // no warning, NullReferenceException at run time
if (winner is not null)   // `is not` since C# 9
{
    winner.Length;        // no warning: checked
}
```

:::

- **Null-conditional assignment** `?.` on the left side assigns only when the receiver is not `null`.

::: details since C# 14

```csharp
match?.Winner = "saberLiou"; // skipped if match is null
```

:::

## Strings

- **`string`** is immutable, and **verbatim strings** `@"..."` skip escapes; **`StringBuilder`** builds strings efficiently.

::: details since C# 1.0

```csharp
string call = "Love all";
call += ", play!";                   // a new string; the old one is unchanged
var path = @"C:\scores\game1.txt";   // verbatim: no escapes

var log = new StringBuilder();
log.Append("serve").Append(", smash");
```

:::

- **Interpolated strings** `$"..."` embed expressions with optional formats.

::: details since C# 6

```csharp
var (server, score) = ("saberLiou", 19);
$"{server} serves at {score}";            // "saberLiou serves at 19"
$"{server,-10}|{score:D2}";               // left-aligned to 10 chars, 2 digits
```

:::

- **Raw string literals** `"""..."""` need no escapes; with `$$`, double braces interpolate and a single brace stays literal.

::: details since C# 11

```csharp
var json = $$"""
    {
      "server": "{{server}}",
      "score": {{score}}
    }
    """; // the closing """ sets the indentation to remove
```

:::

- **UTF-8 string literals** `u8` are `ReadOnlySpan<byte>`.

::: details since C# 11

```csharp
ReadOnlySpan<byte> call = "Love all"u8;
```

:::

## Pattern Matching

- **Type patterns** in `is` and `switch` test a type and bind a variable; `case ... when` adds a condition.

::: details since C# 7.0

```csharp
if (shot is Smash smash)
{
    Console.WriteLine(smash.SpeedKmh);
}

switch (shot)
{
    case Smash s when s.SpeedKmh > 400: Console.WriteLine("winner"); break;
    case Smash s: Console.WriteLine("smash"); break;
    case null: break;
}
```

:::

- **`switch` expressions**, **property patterns** `{ P: pattern }`, **tuple patterns** and **positional patterns** (by `Deconstruct`).

::: details since C# 8

```csharp
string call = (server, receiver) switch
{
    (30, _) => "server wins",        // the side reaching 30 first wins
    (_, 30) => "receiver wins",
    var (s, r) when s >= 21 && s - r >= 2 => "server wins",
    var (s, r) when r >= 21 && r - s >= 2 => "receiver wins",
    _ => "play on",
};

bool isSmash = shot is Smash { SpeedKmh: 400 };
```

:::

- **Relational patterns** `<`, `>=`, ... and **logical patterns** `and`, `or`, `not`.

::: details since C# 9

```csharp
string half = score switch
{
    >= 0 and < 11 => "before the interval",
    >= 11 and <= 30 => "after the interval",
    _ => "invalid",
};

if (winner is not null) {}
```

:::

- **Extended property patterns** reach nested properties with `.`.

::: details since C# 10

```csharp
if (match is { Umpire.Name: "Lee" }) {} // before: { Umpire: { Name: "Lee" } }
```

:::

- **List patterns** `[...]` match sequences, with `..` for the rest.

::: details since C# 11

```csharp
string summary = games switch
{
    [] => "not started",
    [_] => "first game",
    [var first, .., var last] => $"{first} ... {last}",
};
```

:::

## Expressions and Statements

### Operators and Expressions

- **Expressions** include the conditional `?:`, compound assignment and `checked` overflow checks.

::: details since C# 1.0

```csharp
string court = score % 2 == 0 ? "right" : "left";
byte points = 255;
checked { points++; }  // OverflowException; unchecked by default, wraps to 0
```

:::

- **`nameof`** gives the name of a variable, type or member as a string.
  - `nameof` of an unbound generic type, ex. `nameof(List<>)`, since C# 14.

::: details since C# 6

```csharp
throw new ArgumentOutOfRangeException(nameof(score)); // "score", kept in sync by renames
```

:::

- **`throw` expressions** throw inside `??`, `?:` and lambdas.

::: details since C# 7.0

```csharp
Name = name ?? throw new ArgumentNullException(nameof(name));
```

:::

- **Indices** `^n` count from the end, and **ranges** `a..b` slice arrays, spans and strings.

::: details since C# 8

```csharp
int[] games = { 21, 19, 21 };
games[^1];                    // 21: the last game
games[..2];                   // { 21, 19 }
"Love all, play!"[..8];       // "Love all"
```

:::

### Statements

- **`if`**, **`switch`**, **`for`**, **`foreach`**, **`while`** and **`do`**; `switch` sections cannot fall through.

::: details since C# 1.0

```csharp
foreach (var player in players)
{
    Console.WriteLine(player);
}

switch (score % 2)
{
    case 0:
        court = "right";
        break;              // required: no fall-through
    default:
        court = "left";
        break;
}
```

:::

- **Labeled `break` and `continue`** target an enclosing loop or `switch` by label.

::: details since C# 15

```csharp
games: for (int game = 1; game <= 3; game++)
{
    for (int rally = 1; ; rally++)
    {
        if (rally == 21)
        {
            continue games; // next game
        }
    }
}
```

:::

- **`lock`** lets one thread at a time run a block.

::: details since C# 1.0

```csharp
private readonly object _gate = new();
lock (_gate)
{
    _score++;
}
```

:::

- **`System.Threading.Lock`** is a dedicated lock type, and `lock` on it uses its faster API.

::: details since C# 13

```csharp
private readonly Lock _gate = new();
lock (_gate)
{
    _score++;
}
```

:::

## Namespaces

- **`namespace`** groups types, **`using`** imports a namespace, and **`using` aliases** rename one.

::: details since C# 1.0

```csharp
using System.Collections.Generic;
using Scores = System.Collections.Generic.Dictionary<string, int>;

namespace Badminton.Scoring
{
    class Game { }
}
```

:::

- **`using static`** imports the static members of a type.

::: details since C# 6

```csharp
using static System.Math;

Max(21, 19); // without Math.
```

:::

- **File-scoped namespaces** apply to the whole file without braces.

::: details since C# 10

```csharp
namespace Badminton.Scoring;

class Game { }
```

:::

- **Aliases of any type**, ex. tuples and arrays.

::: details since C# 12

```csharp
using Score = (int Server, int Receiver);

Score deuce = (20, 20);
```

:::

## Classes

### Classes and Objects

- **`class`** has fields, constructors, methods and properties; **`static`** members belong to the class, and **static classes** (since C# 2.0) have only static members.

::: details since C# 1.0

```csharp
class Player
{
    private int _score;                          // field
    public static int PointsToWin = 21;          // shared by all players

    public Player(string name) { Name = name; }  // constructor
    public string Name { get; }

    public void WinRally() => _score++;
}

var player = new Player("saberLiou");
```

:::

- **Object initializers** set properties after the constructor.

::: details since C# 3.0

```csharp
var game = new Game { Server = 0, Receiver = 0 };
```

:::

- **`required` members** must be set by every object initializer.

::: details since C# 11

```csharp
class Match
{
    public required string Umpire { get; init; }
}

var match = new Match();                 // error: required member 'Umpire' must be set
var match2 = new Match { Umpire = "Lee" };
```

:::

- **Primary constructors** put parameters on the class, in scope for the whole body.

::: details since C# 12

```csharp
class Player(string name, int ranking)
{
    public string Name => name;
    public bool IsSeeded => ranking <= 8;
}
```

:::

### Properties

- **Properties** wrap fields with `get` and `set` accessors.

::: details since C# 1.0

```csharp
private int _score;
public int Score
{
    get { return _score; }
    set { _score = value; }
}
```

:::

- **Auto-implemented properties** generate the backing field.
  - Initializers and expression-bodied properties since C# 6.

::: details since C# 3.0

```csharp
public int Score { get; set; }
public int Cap { get; } = 30;                                // since C# 6
public string Court => Score % 2 == 0 ? "right" : "left";    // since C# 6
```

:::

- **`init`** accessors allow setting only during initialization.

::: details since C# 9

```csharp
public string Umpire { get; init; }

var match = new Match { Umpire = "Lee" };
match.Umpire = "Kim";   // error: init-only property
```

:::

- **`field`** keyword refers to the compiler-generated backing field inside an accessor.

::: details since C# 14

```csharp
public int Score
{
    get;
    set => field = value is >= 0 and <= 30 ? value : throw new ArgumentOutOfRangeException(nameof(value));
}
```

:::

### Access Modifiers

- From most to least visible: **`public`** → **`protected internal`** (assembly or subclasses) → **`internal`** (assembly) / **`protected`** (subclasses) → **`private`** (the type only, the default for members).

::: details since C# 1.0

```csharp
public class Match
{
    public string Id = "";             // everywhere
    protected internal int Court;      // this assembly + subclasses anywhere
    internal string Venue = "";        // this assembly only
    protected int[] Scores = new int[2]; // subclasses only
    private string _umpireNote = "";   // Match only
}
```

:::

- **`private protected`**: subclasses in the same assembly only.

::: details since C# 7.2

```csharp
private protected int Interval = 60; // seconds
```

:::

- **`file`** limits a type to its source file.

::: details since C# 11

```csharp
file class ScoreParser { } // invisible to other files, ex. for source generators
```

:::

### Partial Types

- **`partial`** splits a class across files, and **partial methods** (since C# 3.0) are declared in one part and implemented in another, ex. for generated code.
  - Partial properties and indexers since C# 13; partial constructors and events since C# 14.

::: details since C# 2.0

```csharp
// Match.cs
public partial class Match
{
    partial void OnScoreChanged();
}

// Match.Generated.cs
public partial class Match
{
    partial void OnScoreChanged() => Console.WriteLine("score changed");
}
```

:::

### Extension Members

- **Extension methods** add methods to existing types from a static class, with `this` on the first parameter.

::: details since C# 3.0

```csharp
static class ScoreExtensions
{
    public static string ServiceCourt(this int score) => score % 2 == 0 ? "right" : "left";
}

19.ServiceCourt(); // "left"
```

:::

- **Extension blocks** `extension(...)` also add properties, static members and operators.
  - Extension indexers since C# 15.

::: details since C# 14

```csharp
static class ScoreExtensions
{
    extension(int score)
    {
        public string ServiceCourt => score % 2 == 0 ? "right" : "left"; // extension property
    }
}

19.ServiceCourt; // "left"
```

:::

### Indexers

- **Indexers** `this[...]` let an object be indexed like an array.

::: details since C# 1.0

```csharp
class Match
{
    private readonly int[][] _games = new int[3][];
    public int[] this[int game] => _games[game - 1]; // 1-based games
}

var firstGame = match[1];
```

:::

## Object-Oriented Programming

### Inheritance

- **Single inheritance** `: Base`; **`virtual`** / **`override`** for polymorphism, **`abstract`** for members without a body, **`sealed`** to stop inheritance, and **`base`** to call the parent.

::: details since C# 1.0

```csharp
abstract class Shot
{
    public abstract int SpeedKmh { get; }
    public virtual string Describe() => $"{SpeedKmh} km/h";
}

sealed class Smash : Shot
{
    public override int SpeedKmh => 400;
    public override string Describe() => "smash at " + base.Describe();
}

Shot shot = new Smash();
shot.Describe(); // "smash at 400 km/h": the override is chosen at run time
```

:::

- **Covariant return types**: an override can return a more derived type.

::: details since C# 9

```csharp
class Shot { public virtual Shot Copy() => new Shot(); }
class Smash : Shot { public override Smash Copy() => new Smash(); }
```

:::

### Interfaces

- **`interface`** declares members that a class or struct implements; a type can implement many, and **explicit implementation** hides a member behind the interface.

::: details since C# 1.0

```csharp
interface IScorer
{
    int Points { get; }
}

class Player : IScorer, IComparable<Player>
{
    public int Points { get; set; }
    int IComparable<Player>.CompareTo(Player? other) => Points.CompareTo(other!.Points); // explicit
}
```

:::

- **Default interface methods** give a body that implementers can keep.

::: details since C# 8

```csharp
interface IScorer
{
    int Points { get; }
    bool IsGamePoint => Points >= 20; // default implementation
}
```

:::

- **Static abstract members** in interfaces, implemented per type and called through a type parameter, ex. generic math.

::: details since C# 11

```csharp
interface IDiscipline
{
    static abstract int PlayersPerSide { get; }
}

class Singles : IDiscipline { public static int PlayersPerSide => 1; }
class Doubles : IDiscipline { public static int PlayersPerSide => 2; }

int Players<T>() where T : IDiscipline => T.PlayersPerSide * 2;
Players<Doubles>(); // 4
```

:::

### Closed Hierarchies

- **`closed`** classes can be derived only in their own assembly, so a `switch` over their subclasses is exhaustive without a default arm.

::: details since C# 15

```csharp
public closed record class RallyEnd;
public record class Winner(string Side) : RallyEnd;
public record class Fault(string Kind) : RallyEnd;

string call = end switch
{
    Winner w => $"point to {w.Side}",
    Fault f => $"fault: {f.Kind}",
};
```

:::

## Exceptions and Errors

### Exceptions

- **`try` / `catch` / `finally`** and **`throw`**; there are no checked exceptions, and **`throw;`** rethrows with the original stack trace.

::: details since C# 1.0

```csharp
try
{
    int points = int.Parse("21-19");
}
catch (FormatException e)
{
    Console.Error.WriteLine(e.Message);
    throw;                    // `throw e;` would reset the stack trace
}
finally
{
    Console.WriteLine("always runs");
}

class ScoreOverCapException(int points) // custom exception, primary constructor since C# 12
    : Exception($"{points} is over the 30-point cap");
```

:::

- **Exception filters** `when` catch only when a condition is true, without unwinding the stack otherwise.

::: details since C# 6

```csharp
catch (HttpRequestException e) when (e.StatusCode == HttpStatusCode.NotFound)
{
    Console.WriteLine("match not found");
}
```

:::

### Resource Cleanup

- **`IDisposable` + `using`** releases resources deterministically.

::: details since C# 1.0

```csharp
class CourtBooking : IDisposable
{
    public CourtBooking() => Console.WriteLine("book the court");
    public void Dispose() => Console.WriteLine("release the court");
}

using (var booking = new CourtBooking())
{
    Console.WriteLine("play");
} // book → play → release, even if an exception is thrown
```

:::

- **`using` declarations** dispose at the end of the enclosing scope, without braces.

::: details since C# 8

```csharp
using var booking = new CourtBooking();
Console.WriteLine("play");
// disposed when the method ends
```

:::

- **Finalizers** `~Type()` run before garbage collection, but not at a known time; use them only as a safety net behind `Dispose`, ex. through `SafeHandle`.

::: details since C# 1.0

```csharp
class CourtBooking
{
    ~CourtBooking() => Console.WriteLine("released by the GC");
}
```

:::

## Methods

### Parameters

- **`ref`** passes a variable by reference, **`out`** returns an extra value, and **`params`** takes any number of arguments.

::: details since C# 1.0

```csharp
void WinRally(ref int score) => score++;
bool TryParseScore(string text, out int points) => int.TryParse(text, out points);
int Total(params int[] games) => games.Sum();

int score = 20;
WinRally(ref score);        // 21
Total(21, 19, 21);          // 61
```

:::

- **Optional parameters** and **named arguments**.

::: details since C# 4

```csharp
void StartGame(string server, int pointsToWin = 21, int cap = 30) { }

StartGame("saberLiou");
StartGame("saberLiou", cap: 30);
```

:::

- **`out var`** declares the variable in the call.

::: details since C# 7.0

```csharp
if (int.TryParse("21", out var points)) { }
```

:::

- **`in`** passes a large struct by read-only reference.

::: details since C# 7.2

```csharp
double Distance(in Point a, in Point b) => Math.Sqrt(Math.Pow(a.X - b.X, 2) + Math.Pow(a.Y - b.Y, 2));
```

:::

- **`params` collections** accept spans and other collection types, avoiding an array allocation.

::: details since C# 13

```csharp
int Total(params ReadOnlySpan<int> games)
{
    var sum = 0;
    foreach (var game in games) sum += game;
    return sum;
}

Total(21, 19, 21); // no array allocated
```

:::

### Local Functions

- **Local functions** are declared inside a method; **`static`** ones (since C# 8) cannot capture local variables.

::: details since C# 7.0

```csharp
string Call(int server, int receiver)
{
    return IsGame(server, receiver) || IsGame(receiver, server) ? "game" : "play on";

    static bool IsGame(int a, int b) => a == 30 || (a >= 21 && a - b >= 2);
}
```

:::

- **Expression-bodied members** `=>` for one-expression methods and read-only properties.
  - Constructors, finalizers and accessors since C# 7.0.

::: details since C# 6

```csharp
string ServiceCourt(int score) => score % 2 == 0 ? "right" : "left";
```

:::

### Lambda Expressions

- **Lambdas** `(params) => body` create delegates and expression trees, replacing **anonymous methods** `delegate (...) { }` (since C# 2.0).

::: details since C# 3.0

```csharp
Func<int, bool> isGamePoint = score => score >= 20;
Action<string> announce = call => Console.WriteLine(call);
Comparison<Player> byRanking = (a, b) => a.Ranking.CompareTo(b.Ranking);

Action old = delegate { Console.WriteLine("interval: 60 seconds"); }; // anonymous method
```

:::

- **Static lambdas** cannot capture variables; **discard parameters** `_` ignore arguments.

::: details since C# 9

```csharp
Func<int, int, int> add = static (a, b) => a + b;
EventHandler onLet = (_, _) => Console.WriteLine("let");
```

:::

- **Natural type**: `var` infers a delegate type from a lambda or method group; lambdas can also take attributes and an explicit return type.

::: details since C# 10

```csharp
var serviceCourt = (int score) => score % 2 == 0 ? "right" : "left"; // Func<int, string>
var parse = int.Parse;                                              // Func<string, int>
```

:::

- **Default parameter values** and `params` in lambdas.

::: details since C# 12

```csharp
var startGame = (string server, int pointsToWin = 21) => $"{server} to {pointsToWin}";
startGame("saberLiou"); // "saberLiou to 21"
```

:::

- **Modifiers on lambda parameters** such as `out` and `ref` without writing parameter types.

::: details since C# 14

```csharp
delegate bool TryParse<T>(string text, out T result);

TryParse<int> parse = (text, out result) => int.TryParse(text, out result);
```

:::

## Delegates and Events

- **`delegate`** is a type-safe function reference, combinable with `+=` (multicast); **`event`** lets outside code only subscribe `+=` and unsubscribe `-=`.

::: details since C# 1.0

```csharp
class Game
{
    public event EventHandler<int>? PointScored; // EventHandler<T> since .NET Framework 2.0

    public void WinRally(int score) => PointScored?.Invoke(this, score); // ?.Invoke since C# 6
}

var game = new Game();
game.PointScored += (sender, score) => Console.WriteLine($"score: {score}");
game.PointScored(game, 21); // error: an event can only be raised by its class
```

:::

## Generics

- **Generic types and methods** take type parameters, checked at compile time without boxing; **`where`** constrains them.

::: details since C# 2.0

```csharp
class Pair<T> where T : IComparable<T>
{
    public Pair(T left, T right) => (Left, Right) = (left, right);
    public T Left { get; }
    public T Right { get; }
    public T Leader => Left.CompareTo(Right) >= 0 ? Left : Right;
}

new Pair<int>(21, 19).Leader; // 21
T Max<T>(T a, T b) where T : IComparable<T> => a.CompareTo(b) >= 0 ? a : b;
```

:::

- **Covariance `out`** and **contravariance `in`** on interface and delegate type parameters.

::: details since C# 4

```csharp
IEnumerable<Smash> smashes = new List<Smash>();
IEnumerable<Shot> shots = smashes;          // covariant: IEnumerable<out T>

Action<Shot> playAny = shot => { };
Action<Smash> playSmash = playAny;          // contravariant: Action<in T>
```

:::

- **More constraints**: `unmanaged`, `Enum` and `Delegate` (since C# 7.3), and `notnull` (since C# 8).

::: details since C# 7.3

```csharp
T Parse<T>(string name) where T : struct, Enum => Enum.Parse<T>(name);
Parse<ServiceCourt>("Left");
```

:::

## Collections

- **Generic collections**: `List<T>`, `Dictionary<TKey, TValue>`, `Queue<T>` and `Stack<T>`, and `HashSet<T>` since .NET Framework 3.5.

::: details since .NET Framework 2.0

```csharp
var rallies = new List<int>();
rallies.Add(1);

var scores = new Dictionary<string, int>();
scores["saberLiou"] = 21;
scores.TryGetValue("rival", out var points); // false

var waiting = new Queue<string>();
waiting.Enqueue("pair A");
waiting.Dequeue();         // "pair A": the next pair on court

var shots = new Stack<string>();
shots.Push("serve");
shots.Pop();               // "serve"
```

:::

- **Collection initializers** `{ ... }` call `Add`, and **index initializers** `[key] = value` (since C# 6) set an indexer.

::: details since C# 3.0

```csharp
var games = new List<int> { 21, 19, 21 };
var scores = new Dictionary<string, int> { ["saberLiou"] = 21, ["rival"] = 19 };
```

:::

- **`PriorityQueue<TElement, TPriority>`** dequeues the lowest priority first.

::: details since .NET 6

```csharp
var seeds = new PriorityQueue<string, int>();
seeds.Enqueue("rival", 3);
seeds.Enqueue("saberLiou", 1);
seeds.Dequeue(); // "saberLiou": top seed first
```

:::

- **Collection expressions** `[...]` create arrays, lists, spans and more, with the spread element `..`.

::: details since C# 12

```csharp
int[] games = [21, 19, 21];
List<string> players = ["saberLiou", "rival"];
List<string> doubles = [.. players, "partner A", "partner B"];
```

:::

- **Collection expression arguments** `with(...)` pass constructor arguments, ex. capacity or a comparer.

::: details since C# 15

```csharp
List<string> players = [with(capacity: 4), "saberLiou", "rival"];
HashSet<string> calls = [with(StringComparer.OrdinalIgnoreCase), "Let", "LET"]; // 1 item
```

:::

## LINQ

- **LINQ** queries collections and other sources with **query syntax** or **method syntax**; queries run lazily when enumerated.

::: details since C# 3.0

```csharp
var winners =
    from game in games
    where game.Server >= 21
    orderby game.Server descending
    select game.Winner;

var winners2 = games
    .Where(game => game.Server >= 21)
    .OrderByDescending(game => game.Server)
    .Select(game => game.Winner);           // same query in method syntax

games.Add(new Game(21, 15, "saberLiou"));   // included: the query has not run yet
winners.ToList();                           // runs now
```

:::

- **Expression trees** `Expression<Func<...>>` keep a lambda as data, so `IQueryable` providers translate it, ex. into SQL.

::: details since C# 3.0

```csharp
Expression<Func<Game, bool>> isWon = game => game.Server >= 21;
isWon.Body; // game.Server >= 21, as a BinaryExpression
```

:::

- **Newer operators** such as `Chunk`, `MaxBy`, `DistinctBy` and `Take` with a range.

::: details since .NET 6

```csharp
games.MaxBy(game => game.Server - game.Receiver); // biggest winning margin
rallies.Chunk(11);                                // groups of 11, ex. by interval
games.Take(^1..);                                 // the last game
```

:::

## Asynchronous Programming

- **`async` / `await`** write asynchronous code sequentially; an `async` method returns `Task` or `Task<T>`, and `Task.WhenAll` waits for several.

::: details since C# 5

```csharp
async Task<int> FetchScoreAsync(int court)
{
    await Task.Delay(100);   // frees the thread while waiting
    return 21;
}

var scores = await Task.WhenAll(FetchScoreAsync(1), FetchScoreAsync(2)); // concurrently
```

:::

- **`async Main`** returns `Task` or `Task<int>`.

::: details since C# 7.1

```csharp
static async Task Main()
{
    Console.WriteLine(await FetchScoreAsync(1));
}
```

:::

- **Async streams** `IAsyncEnumerable<T>` with **`await foreach`**, and **`await using`** for `IAsyncDisposable`.

::: details since C# 8

```csharp
async IAsyncEnumerable<int> RalliesAsync()
{
    for (int rally = 1; rally <= 21; rally++)
    {
        await Task.Delay(10);
        yield return rally;
    }
}

await foreach (var rally in RalliesAsync())
{
    Console.WriteLine(rally);
}
```

:::

## Reflection and Attributes

- **Attributes** add metadata to code, read by the compiler, tools or **reflection**.

::: details since C# 1.0

```csharp
[AttributeUsage(AttributeTargets.Method)]
class ScoringAttribute(string name) : Attribute // primary constructor since C# 12
{
    public string Name => name;
    public int PointsToWin { get; set; } = 21;
}

class Game
{
    [Scoring("rally point")]
    public void Play() { }
}

typeof(Game).GetMethod("Play")!.GetCustomAttribute<ScoringAttribute>()!.PointsToWin; // 21
```

:::

- **`[Obsolete]`** marks an API as deprecated: a warning, or an error with `true`.
  - Ex. `BinaryFormatter`: obsolete since .NET 5 → obsolete as error since .NET 8 → removed (always throws) since .NET 9.

::: details since C# 1.0

```csharp
[Obsolete("Use ServiceCourt instead.")]
string Court(int score) => ServiceCourt(score);

[Obsolete("Removed in v2.", error: true)]
string OldCourt(int score) => ServiceCourt(score);
```

:::

- **Caller info attributes** fill parameters with the caller's member name, file and line.
  - `[CallerArgumentExpression]` gives the source text of an argument since C# 10.

::: details since C# 5

```csharp
void Log(string message, [CallerMemberName] string caller = "") =>
    Console.WriteLine($"{caller}: {message}");

void WinRally() => Log("point"); // "WinRally: point"
```

:::

- **Generic attributes** take type parameters instead of `Type` arguments.

::: details since C# 11

```csharp
class ScorerAttribute<T> : Attribute where T : IScorer { }

[Scorer<RallyPointScorer>] // before: [Scorer(typeof(RallyPointScorer))]
class Game { }
```

:::
