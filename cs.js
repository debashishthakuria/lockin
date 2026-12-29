/* Computer Science: notes, runnable C++ and practice.
   Every program in this file was compiled with g++ -std=c++17 -Wall -Wextra
   and run before it was written down here. Nothing Turbo-specific: no
   iostream.h, no conio.h, no void main, no clrscr, no getch. */

Object.assign(NOTES, {

/* ---------- Unit I: Object Oriented Programming in C++ (30 marks) ---------- */
x12cs1:{
 intro:"Unit I carries 30 of the 70 theory marks, the largest single block in the paper, and it is the unit the practical is built on. The questions come in two shapes: define and explain a concept, and write or correct a small program. Both reward the same thing, knowing exactly what the compiler does with a class.",
 objectives:["Explain data hiding, encapsulation, abstraction, polymorphism and inheritance with an example of each","Write a class with private data, public member functions, a constructor and a destructor","Say when a copy constructor runs and why pass by reference avoids it","Derive a class publicly, privately and protectedly and say what each does to access","Read and write text and binary files with fstream, and know the open modes","Use new and delete correctly, including arrays and a self referential structure"],
 formulas:["class Name { private: ... public: ... };","Name(args) : member(args) { }   // constructor with an initialiser list","~Name() { }   // destructor, no arguments, cannot be overloaded","class D : public B { };   // public derivation keeps public as public","ofstream f(\"data.txt\");  ifstream f(\"data.txt\");  fstream f(\"data.bin\", ios::in|ios::out|ios::binary);","int* p = new int[n];  delete[] p;","f.get(ch);  f.put(ch);  getline(f, line);  f.read((char*)&obj, sizeof(obj));  f.write((char*)&obj, sizeof(obj));"],
 sections:[
  {h:"What object oriented programming is actually for",
   p:["A class binds data and the functions that work on that data into one type. That single idea gives the five words the paper asks you to define. Data hiding is keeping the data private so only the class's own functions can touch it. Encapsulation is the wrapping itself, data plus functions inside one unit. Abstraction is exposing only what a user of the class needs, so a caller sees push and pop rather than an array and an index.",
      "Inheritance lets a new class reuse an existing one and add to it. Polymorphism lets one function name behave differently for different types, either at compile time through overloading or at run time through virtual functions. A question that asks you to distinguish compile time and run time polymorphism is asking about exactly that split."],
   list:["Class is the type, object is a variable of that type","A class with at least one pure virtual function is abstract and cannot be instantiated","A class with no pure virtual function is concrete","Data hiding is achieved with the private and protected access specifiers"]},
  {h:"A class, a constructor and a destructor",
   p:["A constructor has the same name as the class, no return type, and runs automatically when an object is created. A destructor is the same name with a tilde, takes no arguments, and runs when the object goes out of scope. Both are the places where the paper expects you to notice the order of execution: constructors run in the order the objects are declared, destructors in the reverse order.",
      "The initialiser list after the colon is not decoration. Data members that are themselves objects, and const members, can only be initialised there, not assigned inside the body."],
   code:[{t:"student.cpp",r:"g++ -std=c++17 student.cpp -o student && ./student",c:`#include <iostream>
#include <string>

class Student {
public:
    Student(std::string name, int marks) : name_(std::move(name)), marks_(marks) {
        std::cout << "created " << name_ << '\\n';
    }
    ~Student() { std::cout << "destroyed " << name_ << '\\n'; }

    void addMarks(int extra) { marks_ += extra; }
    int marks() const { return marks_; }
    std::string name() const { return name_; }

private:
    std::string name_;
    int marks_;
};

int main() {
    Student s("Ananya", 72);
    s.addMarks(8);
    std::cout << s.name() << " has " << s.marks() << " marks\\n";
    return 0;
}`}],
   note:"Output: created Ananya, then Ananya has 80 marks, then destroyed Ananya. The destructor runs at the closing brace of main, not before."},
  {h:"Objects as arguments, and the copy constructor",
   p:["Passing an object by value copies it, and that copy is made by the copy constructor. Passing by reference passes the object itself, so no copy is made and changes are visible to the caller. Passing by const reference is the usual choice for a large object you only want to read.",
      "The compiler writes a copy constructor for you that copies each member. You must write your own when a class owns a pointer, because the default one copies the pointer and not what it points to, which gives two objects freeing the same memory. That is the shallow versus deep copy question."],
   f:["void show(Student s)      // copy made, copy constructor runs","void show(Student& s)     // no copy, changes visible","void show(const Student& s) // no copy, read only","Student(const Student& other) : ... { }   // your own deep copy"]},
  {h:"Inheritance and what the access specifier does",
   p:["A derived class inherits the members of its base. Public derivation keeps public members public and protected members protected. Private derivation turns both into private members of the derived class. Protected derivation turns public into protected. Private members of the base are never directly accessible in the derived class, whichever form you use.",
      "Single level is one base, multilevel is a chain, multiple is two or more bases. In multiple inheritance the same base reached twice by different paths creates ambiguity, which is what virtual base classes solve."],
   code:[{t:"shapes.cpp",r:"g++ -std=c++17 shapes.cpp -o shapes && ./shapes",c:`#include <iostream>
#include <memory>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const = 0;
    virtual std::string name() const = 0;
};

class Circle : public Shape {
public:
    explicit Circle(double r) : r_(r) {}
    double area() const override { return 3.14159 * r_ * r_; }
    std::string name() const override { return "circle"; }
private:
    double r_;
};

class Rectangle : public Shape {
public:
    Rectangle(double w, double h) : w_(w), h_(h) {}
    double area() const override { return w_ * h_; }
    std::string name() const override { return "rectangle"; }
private:
    double w_, h_;
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(2.0));
    shapes.push_back(std::make_unique<Rectangle>(3.0, 4.0));

    double total = 0;
    for (const auto& s : shapes) {
        std::cout << s->name() << " area " << s->area() << '\\n';
        total += s->area();
    }
    std::cout << "total " << total << '\\n';
    return 0;
}`}],
   note:"Shape is abstract because area and name are pure virtual. The call s->area() is resolved at run time from the actual object, which is run time polymorphism. A virtual destructor is not optional here: without it, deleting through a base pointer would skip the derived destructor."},
  {h:"Data file handling",
   p:["A text file stores characters, so numbers are written as digits and you can read the file in a text editor. A binary file stores the bytes of the object, so it is compact and exact but unreadable in an editor. The three stream classes are ifstream for reading, ofstream for writing and fstream for both.",
      "Open modes combine with the bitwise OR: ios::in, ios::out, ios::app, ios::ate, ios::trunc, ios::binary. A file opened with ofstream is truncated by default, so an existing file is lost unless you add ios::app. Always test the stream before reading: if (!in) means the file did not open."],
   code:[{t:"marks.cpp",r:"g++ -std=c++17 marks.cpp -o marks && ./marks",c:`#include <fstream>
#include <iostream>
#include <string>

int main() {
    {
        std::ofstream out("marks.txt");
        out << "Ananya 72\\n" << "Rahul 65\\n" << "Meera 81\\n";
    }

    std::ifstream in("marks.txt");
    std::string name;
    int marks, total = 0, count = 0;
    while (in >> name >> marks) {
        std::cout << name << " " << marks << '\\n';
        total += marks;
        ++count;
    }
    if (count) std::cout << "average " << total / count << '\\n';
    return 0;
}`}],
   list:["Text: get, put, getline, the extraction and insertion operators","Binary: read and write with the address of the object and its size","Position: tellg and tellp report, seekg and seekp move","eof() is true only after a read has failed at end of file, so test the read itself"]},
  {h:"Pointers and dynamic memory",
   p:["new reserves memory on the heap and returns a pointer, delete releases it. For an array it is new[] and delete[]. Forgetting the delete is a leak; deleting twice is undefined behaviour. A self referential structure is a struct with a pointer to its own type, which is how every linked list and tree node is built.",
      "this is a pointer to the object a member function was called on, which is why a member function can return *this or compare addresses. A reference variable is an alias and must be initialised where it is declared; a pointer can be null and can be reseated."],
   code:[{t:"list.cpp",r:"g++ -std=c++17 list.cpp -o list && ./list",c:`#include <iostream>

struct Node {
    int data;
    Node* next;
};

int main() {
    Node* head = new Node{10, nullptr};
    head->next = new Node{20, nullptr};
    head->next->next = new Node{30, nullptr};

    for (Node* p = head; p != nullptr; p = p->next) std::cout << p->data << ' ';
    std::cout << '\\n';

    while (head != nullptr) {
        Node* next = head->next;
        delete head;
        head = next;
    }
    return 0;
}`}],
   note:"Free the nodes while you still hold the next pointer. Deleting head first and then reading head->next is the classic use after free."}
 ]},

/* ---------- Unit II: Data Structure (14 marks) ---------- */
x12cs2:{
 intro:"Unit II is 14 marks and it is the most predictable part of the paper. The questions are definitions and classifications, one or two small algorithms, and stack or queue operations with the array implementation. If you can write binary search, insertion sort, and a stack with push and pop, most of this unit is already yours.",
 objectives:["Classify data structures as primitive or non-primitive, linear or non-linear, static or dynamic","Compute the address of an element in a one and two dimensional array","Write linear and binary search and say when each applies","Write insertion, selection and bubble sort and give their complexity","Implement a stack and a queue over an array, including overflow and underflow","Convert an infix expression to postfix and evaluate a postfix expression"],
 formulas:["1D address: A[i] = base + i x w, w = size of one element in bytes","2D row major: A[i][j] = base + (i x cols + j) x w","2D column major: A[i][j] = base + (j x rows + i) x w","Stack: push adds at top, pop removes from top, LIFO, both O(1)","Queue: insert at rear, delete at front, FIFO","Circular queue: rear = (rear + 1) % size;  front = (front + 1) % size"],
 sections:[
  {h:"How data structures are classified",
   p:["Primitive structures are the built in ones a language gives you: int, float, char, pointer. Non primitive structures are built from them and split into linear, where the elements form a sequence with one predecessor and one successor, and non linear, where they do not. Arrays, stacks, queues and linked lists are linear. Trees and graphs are non linear.",
      "Static structures have a size fixed at compile time, which is an array. Dynamic structures grow and shrink while the program runs, which is a linked list. The trade is memory and speed: an array gives O(1) access by index, a linked list gives O(1) insertion at a known place but O(n) search."],
   list:["Linear: array, stack, queue, linked list","Non linear: tree, graph","Static: array","Dynamic: linked list, and any structure built with new and delete"]},
  {h:"Arrays and address calculation",
   p:["An array stores elements in consecutive memory, so the address of any element can be computed without walking the array. That is why access by index is constant time and why the base address, the element size and the dimensions are enough to find any element.",
      "For a two dimensional array the language has to choose an order. Row major stores a whole row first, which is what C and C++ do. Column major stores a whole column first. A board question almost always gives the base address, the size of one element and the dimensions, and asks for one address: substitute into the formula rather than guessing."],
   f:["A[i] = base + i x w","A[i][j] row major = base + (i x cols + j) x w","A[i][j] column major = base + (j x rows + i) x w"]},
  {h:"Searching",
   p:["Linear search compares each element in turn and works on any array, sorted or not, in O(n). Binary search needs the array sorted, halves the range each step, and costs O(log n). For 1000 elements that is about 10 comparisons instead of 1000, which is the whole point of sorting first.",
      "The most common mistake in a written binary search is the loop condition and the update. Use low <= high with mid = low + (high - low) / 2, move low to mid + 1 and high to mid - 1, and return -1 when the loop ends."],
   code:[{t:"binary_search.cpp",r:"g++ -std=c++17 binary_search.cpp -o bs && ./bs",c:`#include <iostream>
#include <vector>

int binarySearch(const std::vector<int>& a, int key) {
    int low = 0, high = static_cast<int>(a.size()) - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    std::vector<int> a = {3, 8, 12, 19, 25, 31, 40};
    for (int key : {19, 7}) {
        int at = binarySearch(a, key);
        if (at >= 0) std::cout << key << " found at index " << at << '\\n';
        else std::cout << key << " not present\\n";
    }
    return 0;
}`}]},
  {h:"Sorting",
   p:["Insertion sort takes each element and inserts it into the sorted part on its left, shifting larger elements right. Selection sort finds the smallest remaining element and swaps it into place. Bubble sort swaps adjacent out of order pairs until nothing moves. All three are O(n squared) in the average and worst case, and insertion sort is O(n) on data that is already nearly sorted.",
      "Merge sort and quick sort are the O(n log n) pair. Merge sort splits, sorts and merges, and needs extra space. Quick sort partitions around a pivot and sorts in place, but degrades to O(n squared) on an already sorted array with a bad pivot choice."],
   code:[{t:"insertion_sort.cpp",r:"g++ -std=c++17 insertion_sort.cpp -o isort && ./isort",c:`#include <iostream>
#include <vector>

void insertionSort(std::vector<int>& a) {
    for (std::size_t i = 1; i < a.size(); ++i) {
        int key = a[i];
        int j = static_cast<int>(i) - 1;
        while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; --j; }
        a[j + 1] = key;
    }
}

void print(const std::vector<int>& a) {
    for (int x : a) std::cout << x << ' ';
    std::cout << '\\n';
}

int main() {
    std::vector<int> a = {9, 4, 7, 1, 8, 2};
    insertionSort(a);
    print(a);
    return 0;
}`}]},
  {h:"Stacks",
   p:["A stack is LIFO: the last item pushed is the first popped. Only the top is accessible, so push and pop are O(1). Overflows happen when you push onto a full stack, underflow when you pop an empty one, and a written answer should mention both.",
      "The two exam applications are expression conversion and evaluation. Infix to postfix uses a stack for operators: an operand goes straight to the output, an operator pops while the stack top has greater or equal precedence, and brackets are pushed and popped to match. Evaluating postfix uses a stack of values: push operands, and on an operator pop two, apply, push the result."],
   code:[{t:"postfix.cpp",r:"g++ -std=c++17 postfix.cpp -o postfix && ./postfix",c:`#include <iostream>
#include <string>

struct CharStack {
    char data[100];
    int top = -1;
    void push(char c) { data[++top] = c; }
    char pop() { return data[top--]; }
    char peek() const { return data[top]; }
    bool empty() const { return top < 0; }
};

int precedence(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

std::string toPostfix(const std::string& infix) {
    CharStack st;
    std::string out;
    for (char c : infix) {
        if (c == ' ') continue;
        if (c >= '0' && c <= '9') out += c;
        else if (c == '(') st.push(c);
        else if (c == ')') {
            while (!st.empty() && st.peek() != '(') out += st.pop();
            if (!st.empty()) st.pop();
        } else {
            while (!st.empty() && st.peek() != '(' && precedence(st.peek()) >= precedence(c)) out += st.pop();
            st.push(c);
        }
    }
    while (!st.empty()) out += st.pop();
    return out;
}

int main() {
    std::cout << toPostfix("2+3*4") << '\\n';
    std::cout << toPostfix("(2+3)*4") << '\\n';
    return 0;
}`}],
   note:"Output is 234*+ then 23+4*. The same function handles both because precedence decides whether the incoming operator waits."},
  {h:"Queues",
   p:["A queue is FIFO: insert at the rear, delete at the front. In a plain array implementation both indices keep moving right, so the space at the front is wasted after deletions. A circular queue wraps the indices with the modulus operator and reuses that space, which is the version worth writing in an answer.",
      "A linked implementation avoids the fixed size entirely: keep a front and a rear pointer, and both insert and delete are O(1)."],
   code:[{t:"circular_queue.cpp",r:"g++ -std=c++17 circular_queue.cpp -o cq && ./cq",c:`#include <iostream>

class CircularQueue {
public:
    explicit CircularQueue(int size) : cap(size), data(new int[size]), front(0), rear(-1), count(0) {}
    ~CircularQueue() { delete[] data; }

    bool enqueue(int value) {
        if (count == cap) return false;
        rear = (rear + 1) % cap;
        data[rear] = value;
        ++count;
        return true;
    }

    bool dequeue(int& value) {
        if (count == 0) return false;
        value = data[front];
        front = (front + 1) % cap;
        --count;
        return true;
    }

    int size() const { return count; }

private:
    int cap, *data, front, rear, count;
};

int main() {
    CircularQueue q(3);
    q.enqueue(1); q.enqueue(2); q.enqueue(3);
    std::cout << "full, fourth enqueue: " << q.enqueue(4) << '\\n';
    int v;
    q.dequeue(v); std::cout << "out " << v << '\\n';
    q.enqueue(4);
    while (q.dequeue(v)) std::cout << "out " << v << '\\n';
    return 0;
}`}]}
 ]}
});

Object.assign(NOTES, {

/* ---------- Unit III: DBMS and SQL (8 marks) ---------- */
x12cs3:{
 intro:"Unit III is 8 marks and it is almost entirely vocabulary plus writing SQL. The definitions are short and exact, so they are easy marks, and the SQL questions are usually four to six statements against one or two small tables. Practise by writing the queries on paper until the syntax is automatic.",
 objectives:["Define domain, tuple, attribute, relation, degree and cardinality","Distinguish primary key, candidate key, alternate key and foreign key","Write relational algebra for selection, projection, union and Cartesian product","Create and alter tables with the right data types","Write SELECT queries with WHERE, IN, BETWEEN, GROUP BY, HAVING and ORDER BY","Use the aggregate functions and join two tables"],
 formulas:["CREATE TABLE student (roll NUMBER(4) PRIMARY KEY, name VARCHAR2(30), marks NUMBER(3));","INSERT INTO student VALUES (1, 'Ananya', 72);","SELECT name, marks FROM student WHERE marks > 60 ORDER BY marks DESC;","SELECT dept, AVG(marks) FROM student GROUP BY dept HAVING AVG(marks) > 60;","UPDATE student SET marks = marks + 5 WHERE roll = 1;","DELETE FROM student WHERE marks < 30;","ALTER TABLE student ADD (city VARCHAR2(20));  DROP TABLE student;","SELECT s.name, d.hod FROM student s, dept d WHERE s.dept = d.name;"],
 sections:[
  {h:"The relational model in the board's own words",
   p:["A relation is a table with rows and columns. A tuple is one row. An attribute is one column. The domain is the set of allowed values for an attribute, so the domain of marks might be 0 to 100. Degree is the number of attributes, cardinality is the number of tuples. Those six definitions are worth writing down until they are exact, because the paper asks for them directly.",
      "A primary key uniquely identifies a row and cannot be null. A candidate key is any attribute or minimal combination that could serve as primary key; the one you choose is the primary and the rest become alternate keys. A foreign key is an attribute in one table that refers to the primary key of another, and it is what links the two tables together."],
   list:["Redundancy: the same fact stored twice","Inconsistency: two copies that disagree, which redundancy makes possible","DBMS: the software that stores, retrieves and controls access to the data","Advantage: sharing, control of redundancy, integrity, security, backup"]},
  {h:"Relational algebra",
   p:["Relational algebra is the set of operations on relations, and the paper asks for the symbols. Selection picks rows that satisfy a condition and is written sigma. Projection picks columns and is written pi. Union combines the rows of two relations with the same structure. Cartesian product pairs every row of one with every row of the other, and it is the operation a join is built from.",
      "A join is a Cartesian product followed by a selection on the matching column, which is why an equi join in SQL is written as a product in the FROM clause plus an equality in WHERE."],
   f:["sigma(condition)(relation)   // rows","pi(columns)(relation)        // columns","R union S                    // rows in either","R x S                        // every pair"]},
  {h:"SQL: two languages in one",
   p:["SQL splits into DDL, which defines structures, and DML, which works on the rows. CREATE, ALTER and DROP are DDL. INSERT, UPDATE, DELETE and SELECT are DML. A question that says write a command to create a table wants DDL; a question that says insert a record wants DML.",
      "The data types the syllabus names are NUMBER and DECIMAL for numbers, CHAR and VARCHAR and VARCHAR2 for text, and DATE for dates. CHAR is fixed length and pads with spaces; VARCHAR2 stores what you give it, which is why names use VARCHAR2."],
   code:[{t:"school.sql",r:"run in MySQL, Oracle or any SQL console",c:`CREATE TABLE student (
    roll   NUMBER(4) PRIMARY KEY,
    name   VARCHAR2(30) NOT NULL,
    dept   VARCHAR2(10),
    marks  NUMBER(3),
    dob    DATE
);

INSERT INTO student VALUES (1, 'Ananya', 'Science', 72, DATE '2009-04-12');
INSERT INTO student VALUES (2, 'Rahul',  'Science', 65, DATE '2009-07-30');
INSERT INTO student VALUES (3, 'Meera',  'Arts',    81, DATE '2009-01-05');

SELECT name, marks FROM student WHERE marks BETWEEN 60 AND 80;
SELECT dept, AVG(marks) FROM student GROUP BY dept HAVING AVG(marks) > 60;
SELECT name FROM student WHERE dept IN ('Science') ORDER BY marks DESC;`}],
   note:"BETWEEN is inclusive at both ends. HAVING filters groups after GROUP BY, WHERE filters rows before it. Using WHERE with an aggregate function is the single most common mistake in this unit."},
  {h:"Functions and joins",
   p:["The five aggregate functions are SUM, AVG, COUNT, MAX and MIN. They work on a column and return one value, or one value per group when there is a GROUP BY. COUNT(*) counts rows, COUNT(column) counts non null values, and the two give different answers when the column has nulls.",
      "An equi join matches rows where a column in one table equals a column in the other. Write both tables in FROM with aliases and put the equality in WHERE. A Cartesian product with no condition returns every pair, which is almost never what the question wants."],
   code:[{t:"join.sql",r:"",c:`CREATE TABLE dept (
    dname VARCHAR2(10) PRIMARY KEY,
    hod   VARCHAR2(30)
);

SELECT s.name, d.hod
FROM student s, dept d
WHERE s.dept = d.dname
ORDER BY s.name;`}]}
 ]},

/* ---------- Unit IV: Boolean Algebra (8 marks) ---------- */
x12cs4:{
 intro:"Unit IV is 8 marks of rules and small manipulations. The paper asks for laws, for DeMorgan, for a truth table or a canonical form, and for a reduced expression, sometimes with a Karnaugh map. Nothing here is long; everything here is exact.",
 objectives:["State the laws of Boolean algebra and apply them to simplify an expression","Use the principle of duality and DeMorgan's laws correctly","Write the SOP and POS form of a function from its truth table","Reduce an expression with a Karnaugh map up to four variables","Draw a circuit for an expression using NAND and NOR as universal gates"],
 formulas:["A + 0 = A;  A . 1 = A            // identity","A + A = A;  A . A = A            // idempotent","A + A' = 1;  A . A' = 0          // complement","A + AB = A;  A(A + B) = A        // absorption","(A + B)' = A' . B';  (A . B)' = A' + B'   // DeMorgan","A + A'B = A + B;  A(A' + B) = AB  // simplification","SOP: sum of minterms, POS: product of maxterms"],
 sections:[
  {h:"Variables, operators and truth tables",
   p:["A Boolean variable takes exactly one of two values, 0 or 1, which map to false and true, low and high, off and on. The three operators are AND, written as a dot or by juxtaposition, OR, written as a plus, and NOT, written as a prime or an overbar.",
      "A truth table lists every combination of inputs and the output for each. For n variables there are 2 to the n rows, so three variables give eight rows. Every question in this unit can be checked against a truth table, and doing so is faster than arguing about a simplification."],
   code:[{t:"truth_table.cpp",r:"g++ -std=c++17 truth_table.cpp -o tt && ./tt",c:`#include <iostream>

int main() {
    std::cout << "A B | A AND B | A OR B | NOT A\\n";
    for (int A = 0; A <= 1; ++A)
        for (int B = 0; B <= 1; ++B)
            std::cout << A << ' ' << B << " |   " << (A && B) << "     |   " << (A || B)
                      << "    |   " << !A << '\\n';
    return 0;
}`}],
   note:"In C++ the operators are && for AND, || for OR and ! for NOT. A single & and | are bitwise, which is a different operation and a different mark."},
  {h:"The laws, and which one a question is testing",
   p:["Most simplifications use four laws: idempotent to remove duplicates, complement to kill a term with its own negation, absorption to drop a term contained in another, and distributive to factor. DeMorgan turns an AND of negations into a negated OR, and the reverse, and it is the law the paper asks for by name most often.",
      "The principle of duality says that swapping AND with OR and 0 with 1 in any valid identity gives another valid identity. It is not a proof method, it is a way to get the second half of a law for free once you know the first."],
   list:["Commutative: A + B = B + A, AB = BA","Associative: A + (B + C) = (A + B) + C","Distributive: A(B + C) = AB + AC, A + BC = (A + B)(A + C)","Involution: (A')' = A"]},
  {h:"SOP, POS and the Karnaugh map",
   p:["A minterm is a product that is 1 for exactly one row of the truth table. The sum of the minterms where the output is 1 is the canonical SOP form. The product of the maxterms where the output is 0 is the canonical POS form. Both describe the same function.",
      "A Karnaugh map arranges the minterms so that neighbouring cells differ in one variable, and grouping adjacent 1s in powers of two removes that variable. Groups of 2, 4, 8 or 16 are allowed; groups may wrap around the edges; a group must be as large as possible, and every 1 must be in at least one group. A four variable map has 16 cells and groups of 8 or 16 are common in board questions."],
   f:["Group of 2 removes 1 variable, group of 4 removes 2, group of 8 removes 3","Overlapping groups are allowed and often necessary","Do not group diagonally; only edge adjacency counts"]},
  {h:"Gates and where Boolean logic shows up outside the unit",
   p:["The gates are NOT, AND, OR, NAND and NOR. NAND and NOR are called universal because either one alone can build the other three. A circuit question usually gives an expression and asks for the gate diagram, or gives a diagram and asks for the expression.",
      "The syllabus also notes that Boolean operators appear in SQL, where AND, OR and NOT combine conditions in a WHERE clause, and in search engine queries, where the same three words narrow or widen a search. That link is worth one sentence in an answer."],
   list:["NOT: one input, output is the complement","AND: output 1 only when all inputs are 1","OR: output 1 when any input is 1","NAND: AND followed by NOT, universal","NOR: OR followed by NOT, universal","XOR: output 1 when the inputs differ"]}
 ]},

/* ---------- Unit V: Networking and Open Source Software (10 marks) ---------- */
x12cs5:{
 intro:"Unit V is 10 marks and it is almost all definitions and short explanations: media, devices, topologies, protocols, security terms and web vocabulary. The marks come from using the right word for the right thing, so this chapter is best revised as a list of pairs rather than as prose.",
 objectives:["Trace networking from ARPANET to the Internet and explain circuit versus packet switching","Use the units of bandwidth and data transfer rate correctly","Compare twisted pair, coaxial, optical fibre and wireless media","Name the device that does each job: modem, hub, switch, router, gateway","Distinguish LAN, WAN and MAN and describe bus, star and tree topologies","Explain TCP/IP, HTTP, FTP, SMTP and POP3 and the web vocabulary","Name the common network attacks and the protection against each"],
 formulas:["Bandwidth: Hz, kHz, MHz, GHz","Data transfer rate: bps, Kbps, Mbps, Gbps, Tbps","1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB","Circuit switching: a dedicated path for the whole call","Packet switching: data split into packets, routed independently, reassembled at the destination"],
 sections:[
  {h:"How the network got here",
   p:["ARPANET was the first packet switching network, funded by the US Department of Defense and running from 1969. The Internet is the network of networks that grew out of it once TCP/IP became the common protocol in 1983. Interspace is the term the syllabus uses for the interconnected space of networks and services that followed.",
      "Circuit switching reserves a path for the whole conversation, which is what a telephone exchange did: the line is yours even while you are silent. Packet switching breaks the message into packets that share the network and are reassembled at the destination, which is far more efficient and is why the Internet works."],
   list:["ARPANET: 1969, first packet switching network","TCP/IP: the common language, adopted 1983","WWW: Tim Berners-Lee, 1989 to 1991, on top of the Internet","Internet is the network; the web is one service on it"]},
  {h:"Media, devices and topology",
   p:["Twisted pair is cheap and short range, coaxial carries more bandwidth, and optical fibre carries the most over the longest distance with no electrical interference. Infrared needs line of sight, radio and microwave do not, and satellite covers what cable cannot reach.",
      "The devices are best learned by the layer they work at. A modem converts between digital and the line's signal. A hub repeats to every port. A switch forwards to the one port that has the destination MAC address. A router forwards between networks by IP address. A gateway joins two networks that use different protocols.",
      "In a bus topology one backbone cable is shared, so a break stops everything. In a star every device has its own link to a central switch, so one cable failing affects one device. A tree is stars joined by a backbone. LAN is one building, MAN is one city, WAN is across cities and countries."],
   f:["LAN: up to a few kilometres, one organisation","MAN: a city, often a cable TV or ISP backbone","WAN: countries, the Internet is the largest WAN"]},
  {h:"Protocols and the wireless generations",
   p:["A protocol is an agreed set of rules for communication. TCP breaks data into packets, numbers them, and retransmits what is lost; IP addresses and routes them. HTTP fetches web pages, FTP moves files, SMTP sends mail and POP3 or IMAP receives it, and VoIP carries voice over IP.",
      "The mobile generations run 1G analogue voice, 2G digital voice and SMS with GSM and CDMA, 3G data with GPRS, 4G broadband, and 5G beyond that. WLL is wireless local loop, a radio link to a fixed phone instead of a cable."],
   list:["TCP/IP: transport and addressing, the base of everything else","HTTP and HTTPS: web pages, HTTPS is HTTP inside TLS","FTP: file transfer, two connections, control and data","SMTP out, POP3 and IMAP in","Telnet: remote login in plain text, replaced by SSH","VoIP: voice as packets"]},
  {h:"Security, cyber law and the web",
   p:["A virus attaches to a file and spreads when the file runs. A worm spreads by itself across a network. A Trojan looks useful and does something else. Spam is unsolicited bulk mail. A cookie is a small file a site stores in the browser to remember you, which is convenient and also a privacy issue. A firewall filters traffic by rule, and antivirus software matches known patterns.",
      "The IT Act 2000, amended in 2008, is the Indian law that covers cyber crime, electronic records and digital signatures. Cyber crime includes hacking, identity theft, phishing and data theft. IPR covers copyright, patents, trademarks and trade secrets, and software is protected by copyright.",
      "The web vocabulary is a list to memorise: WWW is the collection of linked documents, a URL is the address of one, a domain name is the human readable part, HTTP is the protocol that fetches it, a browser renders it, a web server serves it, and hosting is the service that keeps the server running. Client side scripting runs in the browser, server side scripting runs on the server, and Web 2.0 is the read and write web of user content."],
   list:["Open source: source code available, may be modified and redistributed","Free software: free as in freedom, not necessarily free of cost","Examples: Linux, Apache, MySQL, Python, LibreOffice, GIMP","Licences: GPL requires derivatives to stay open; MIT and Apache are permissive"]}
 ]}
});

Object.assign(NOTES, {

/* ---------- Past the syllabus 1: the toolchain ---------- */
x12cs6:{
 intro:"Turbo C++ is not C++. It is a 1990s IDE with a compiler that predates the standard, which is why every school program starts with iostream.h and ends with getch(). Nothing in this app is written that way. Everything here is standard C++17 that compiles with g++ in VS Code, which is also what you will use in a B.Tech lab.",
 objectives:["Say what changes between a Turbo C++ program and a standard C++ program, and why","Install g++ and VS Code and build a single file from the terminal","Write a correct main that returns int, with the standard headers","Use auto, range-for, std::string and std::vector instead of char arrays","Read a compiler error and find the line it is actually about"],
 formulas:["g++ -std=c++17 -Wall -Wextra hello.cpp -o hello","Windows: hello.exe     macOS and Linux: ./hello","#include <iostream>   not   #include <iostream.h>","int main() { ... return 0; }   not   void main()"],
 sections:[
  {h:"What Turbo did that the standard does not",
   p:["The old headers were iostream.h, conio.h, fstream.h and math.h. The standard moved them into the std namespace and dropped the .h: iostream, fstream, cmath. conio.h was a Borland extension for console input, and clrscr, getch and gotoxy came from it. None of those exist in standard C++, so a Turbo program does not compile on g++ without changes.",
      "void main is also wrong in standard C++: main must return int, and returning 0 means success. getch() was there to stop the console window from closing before you could read the output. In VS Code with an integrated terminal that problem does not exist, so getch() is not needed at all.",
      "One more difference that catches people: in Turbo, a for loop variable declared in the loop stayed visible afterwards. In standard C++ its scope is the loop only."],
   list:["iostream.h becomes iostream, and cout becomes std::cout","conio.h, clrscr, getch, gotoxy: delete them, they are not standard","void main becomes int main with return 0","char name[20] becomes std::string name","clrscr() is replaced by clearing the terminal, if you want it at all"]},
  {h:"Setting up g++ and VS Code",
   p:["On Windows the simplest route is MSYS2 and its mingw-w64 g++ package, or a single-file toolchain such as w64devkit; after installing, g++ must answer in a new terminal. On macOS, install the Xcode command line tools with xcode-select --install, which provides clang++ and g++. On Linux, g++ is one apt install away.",
      "In VS Code install the Microsoft C/C++ extension, then either use the terminal or a tasks.json. The terminal is the honest way to start: you see the exact command and the exact error, which is what a lab exam and an interview both assume you can read.",
      "The three commands you need are: build, run, and build with warnings. Put -Wall -Wextra on every build from the first day; the warnings are usually real bugs."],
   code:[{t:"terminal",r:"one file, no project, no build system",c:`# build
g++ -std=c++17 -Wall -Wextra hello.cpp -o hello

# run (Windows)
hello.exe

# run (macOS, Linux)
./hello

# compile several files into one program
g++ -std=c++17 -Wall -Wextra main.cpp student.cpp -o app`}]},
  {h:"The shape of a correct program",
   p:["A standard program includes the headers it uses, and either writes std:: before each name from the library or brings the names in with using. In a small program using namespace std; is fine; in a larger one the explicit std:: is clearer because it shows where each name comes from.",
      "main returns int. A function that returns a value must actually return one on every path, or the behaviour is undefined; the compiler will warn about it with -Wall."],
   code:[{t:"hello.cpp",r:"g++ -std=c++17 hello.cpp -o hello && ./hello",c:`#include <iostream>

int main() {
    std::cout << "Hello, Computer Science\\n";
    return 0;
}`}],
   note:"Two lines of code and one blank line. If your file has conio.h and getch() in it, it is a Turbo program wearing a different name."},
  {h:"auto, range-for, string and vector",
   p:["auto asks the compiler to work out the type from the initialiser. It is not dynamic typing: the type is fixed at compile time, it is just written once by the compiler instead of twice by you. Use it when the type is obvious from the right hand side, and write the type out when it is not.",
      "A range-for loops over every element of a container without an index: for (const auto& s : subjects). Taking the element by const reference avoids copying, which matters for strings.",
      "std::string replaces the char array and knows its own length, so it can grow. std::vector replaces the fixed array and does the same: push_back grows it, size() reports the length, and the elements are still contiguous in memory."],
   code:[{t:"modern.cpp",r:"g++ -std=c++17 modern.cpp -o modern && ./modern",c:`#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> subjects = {"Physics", "Chemistry", "Maths", "Computer Science"};
    for (const auto& s : subjects) std::cout << s << '\\n';

    std::vector<int> marks = {72, 65, 81};
    marks.push_back(90);
    int total = 0;
    for (int m : marks) total += m;
    std::cout << "mean " << total / static_cast<int>(marks.size()) << '\\n';

    std::string line = "OOP and DSA";
    std::cout << line << " has " << line.size() << " characters\\n";
    return 0;
}`}]},
  {h:"Reading the compiler",
   p:["The compiler reports the first error and then a pile of consequences. Fix the first one and rebuild; the rest usually disappear. The three you will meet most are a missing semicolon, an undeclared identifier, and a header that could not be found.",
      "A warning is not noise. -Wall -Wextra will tell you about an unused variable, a comparison between signed and unsigned, and a function that can finish without returning a value, and each of those is a real bug in a program of any size."],
   list:["expected ';' before ... : look at the line above the one reported","'x' was not declared in this scope : the name is misspelled, or declared after use","fatal error: iostream.h: No such file : that is a Turbo header, use <iostream>","undefined reference to main : you compiled a file with no main, or misspelled it"]}
 ]},

/* ---------- Past the syllabus 2: OOP in depth ---------- */
x12cs7:{
 intro:"The syllabus stops at classes, inheritance and a constructor. A B.Tech first year assumes more than that: that you know what a destructor is for, why a copy can be wrong, how virtual dispatch works, what a template is, and how the standard library is used instead of rewriting it. This chapter is that gap.",
 objectives:["Explain RAII and why a destructor makes resource handling safe","Say when the compiler's copy is wrong and write a correct copy or delete it","Explain move semantics in one sentence and use std::move where it belongs","Overload an operator so that its meaning stays obvious","Explain virtual dispatch, override, and why a virtual destructor is required","Write a function template and a class template","Use the STL containers and algorithms instead of hand written loops","Choose composition over inheritance and say why"],
 formulas:["class A { public: virtual ~A() = default; virtual void f() const = 0; };","A(const A& other);  A& operator=(const A& other);  A(A&& other) noexcept;","auto p = std::make_unique<A>();  std::shared_ptr<A> q = std::make_shared<A>();","template <typename T> T max(T a, T b) { return a < b ? b : a; }","std::sort(v.begin(), v.end());  std::count_if(v.begin(), v.end(), pred);","for (const auto& x : v) { }"],
 sections:[
  {h:"RAII, or why C++ has destructors",
   p:["RAII means a resource is acquired in a constructor and released in a destructor. Because the destructor runs when the object goes out of scope, the release happens on every path out of the function, including the one taken by an exception. That is the whole idea, and it is why modern C++ rarely writes a bare new.",
      "When an exception is thrown, the stack unwinds: every fully constructed local object between the throw and the catch is destroyed, in reverse order. Watch the order in the program below: the buffer is released before the catch prints, because the object's scope ended during the unwind."],
   code:[{t:"raii.cpp",r:"g++ -std=c++17 raii.cpp -o raii && ./raii",c:`#include <iostream>
#include <memory>
#include <stdexcept>
#include <string>

class Buffer {
public:
    explicit Buffer(std::size_t n) : data_(new int[n]), size_(n) {
        std::cout << "buffer of " << n << " created\\n";
    }
    ~Buffer() { delete[] data_; std::cout << "buffer released\\n"; }

    int& at(std::size_t i) {
        if (i >= size_) throw std::out_of_range("index " + std::to_string(i) + " out of range");
        return data_[i];
    }

private:
    int* data_;
    std::size_t size_;
};

int main() {
    try {
        Buffer b(3);
        b.at(0) = 5;
        std::cout << "first " << b.at(0) << '\\n';
        std::cout << b.at(7) << '\\n';
    } catch (const std::out_of_range& e) {
        std::cout << "caught: " << e.what() << '\\n';
    }

    auto p = std::make_unique<Buffer>(2);
    std::cout << "unique_ptr alive\\n";
    return 0;
}`}],
   note:"unique_ptr is RAII for a heap object: it deletes what it owns when it goes out of scope, so there is no delete to forget."},
  {h:"Copying, moving and const",
   p:["The compiler writes a copy constructor and a copy assignment for you, member by member. For a class that owns a pointer, that copy is wrong: two objects end up owning one block, and both destructors free it. The fix is a deep copy, or delete the copy and pass by reference.",
      "The rule of three says: if you need a destructor, a copy constructor or a copy assignment, you probably need all three. Modern C++ adds move construction and move assignment, which take the resource from a temporary instead of copying it, and the rule becomes the rule of five.",
      "const on a member function promises not to change the object, and it is what lets you call the function on a const reference. Mark every function that only reads with const; it costs nothing and prevents a whole class of error."],
   f:["Student(const Student& o);            // copy constructor","Student& operator=(const Student& o); // copy assignment","Student(Student&& o) noexcept;         // move constructor","int marks() const;                     // does not modify the object"]},
  {h:"Operator overloading",
   p:["Operator overloading gives an operator a meaning for your type. The rule that keeps it readable is that the meaning should be the obvious one: + adds, == compares, << writes to a stream. Overloading + to concatenate is fine; overloading + to delete something is a bug with a friendly face.",
      "A member function overload takes one fewer argument, because the object itself is the left operand. A friend function is used when the left operand is not your type, which is exactly the case for stream output: the left operand is std::ostream."],
   code:[{t:"fraction.cpp",r:"g++ -std=c++17 fraction.cpp -o fraction && ./fraction",c:`#include <iostream>

class Fraction {
public:
    Fraction(int n, int d) : num(n), den(d) {}
    Fraction operator+(const Fraction& other) const {
        return Fraction(num * other.den + other.num * den, den * other.den);
    }
    friend std::ostream& operator<<(std::ostream& os, const Fraction& f) {
        return os << f.num << '/' << f.den;
    }
private:
    int num, den;
};

int main() {
    Fraction a(1, 2), b(1, 3);
    std::cout << a << " + " << b << " = " << a + b << '\\n';
    return 0;
}`}],
   note:"The real class would reduce the fraction with gcd and guard against a zero denominator. The overload itself is the exam point: a member function for +, a friend for <<."},
  {h:"Virtual functions, and what override buys you",
   p:["A non virtual function is chosen by the type of the pointer or reference. A virtual function is chosen by the type of the object at run time. That single difference is the whole of run time polymorphism, and it is why a vector of Shape pointers can hold circles and rectangles and still call the right area().",
      "A pure virtual function, written = 0, has no body in the base and makes the class abstract. A class with a pure virtual destructor must still define it, because the derived destructor calls it.",
      "Always write override on a function you believe overrides a base function. If the signature does not match, the compiler tells you instead of silently making a new function that is never called, which is the classic hidden bug in this topic."],
   list:["virtual double area() const = 0;  // pure virtual, class is abstract","double area() const override;      // derived, compiler checks the signature","virtual ~Shape() = default;        // required for deletion through a base pointer","Slicing: assigning a derived object to a base object copies only the base part"]},
  {h:"Templates: writing the algorithm once",
   p:["A template is a function or class written for a type you have not chosen yet. The compiler generates a version for each type you actually use, so there is no run time cost and no casting. That is how std::vector holds anything and how std::sort sorts anything that can be compared.",
      "The type is deduced from the arguments for a function template, and written explicitly for a class template: std::vector<int>."],
   code:[{t:"templates.cpp",r:"g++ -std=c++17 templates.cpp -o templates && ./templates",c:`#include <iostream>
#include <string>

template <typename T>
T maximum(const T& a, const T& b) { return a < b ? b : a; }

int main() {
    std::cout << maximum(12, 7) << '\\n';
    std::cout << maximum(std::string("apple"), std::string("mango")) << '\\n';
    return 0;
}`}],
   note:"maximum(\"apple\", \"mango\") with bare string literals would compare pointers, not text. Passing std::string is what makes it compare the characters, which is a good example of why the types matter."},
  {h:"The standard library",
   p:["A container holds the data: vector, array, deque, list, map, unordered_map, set, stack, queue. An iterator is the thing that walks a container, and every algorithm takes a pair of them. That split is why std::sort works on a vector and on an array with the same call shape.",
      "Learn six algorithms and you will rarely write a loop for them again: sort, find, count_if, accumulate, min_element, max_element. A lambda is the short function you pass in, written in place with a capture list."],
   code:[{t:"stl.cpp",r:"g++ -std=c++17 stl.cpp -o stl && ./stl",c:`#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> marks = {72, 65, 81, 90, 58};
    std::sort(marks.begin(), marks.end());
    for (int m : marks) std::cout << m << ' ';
    std::cout << '\\n';

    int total = std::accumulate(marks.begin(), marks.end(), 0);
    std::cout << "total " << total << '\\n';

    auto pass = std::count_if(marks.begin(), marks.end(), [](int m) { return m >= 70; });
    std::cout << "70 or above: " << pass << '\\n';
    return 0;
}`}]},
  {h:"When not to use inheritance",
   p:["Inheritance is for an is-a relationship: a Circle is a Shape. Composition is for a has-a relationship: a Car has an Engine. Most of the inheritance in a beginner's code is really a has-a in disguise, and composition is simpler because it does not create a virtual table, does not tie the two classes' constructors together, and does not break when the base changes.",
      "Prefer composition by default, and reach for inheritance when you genuinely need to be used through a base interface. That one sentence is the whole of the advice you will get in a first year software engineering course."],
   list:["is-a: public inheritance, and only then","has-a: a member, which is composition","Prefer a free function to a member function that does not need the object","Prefer a non virtual interface over a public virtual function with no checks"]}
 ]}
});

Object.assign(NOTES, {

/* ---------- Past the syllabus 3: linear data structures ---------- */
x12cs8:{
 intro:"The syllabus teaches arrays, a stack and a queue. That is the first half of what a data structures course covers, and the half that everything else is built on. This chapter adds the parts a B.Tech course assumes: how to talk about cost, how a vector grows, why std::sort beats a hand written bubble sort, and how a hash table finds a key without searching.",
 objectives:["State the time complexity of an operation and justify it by counting","Use vector correctly and say what push_back costs over many calls","Choose between linear and binary search and between the sorts","Implement a linked list and say what it buys over an array","Use the STL stack, queue and unordered_map","Explain a hash collision and the two standard ways of resolving it"],
 formulas:["O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)","vector push_back: O(1) amortised, O(n) on the call that grows the buffer","vector insert or erase in the middle: O(n)","std::sort: O(n log n) average and worst","unordered_map: O(1) average, O(n) worst when every key collides","Binary search: O(log n), needs a sorted range"],
 sections:[
  {h:"Counting cost instead of timing it",
   p:["Timing a program tells you about the machine as much as the algorithm. Complexity counts how the number of operations grows with the input size n, and ignores constants. That is why O(2n) and O(n + 100) are both written O(n).",
      "The growth order is what matters: at n equal to a million, an O(n squared) algorithm does a trillion steps and an O(n log n) one does about twenty million. A factor of two in the constant never beats a change in the order.",
      "Space complexity is the same idea for memory. Merge sort needs an O(n) temporary array; quick sort needs O(log n) stack for its recursion. An algorithm that is fast but needs a copy of the whole input may still be the wrong choice on a phone."],
   list:["O(1): array index, push and pop on a stack, hash lookup average","O(log n): binary search, balanced tree operations","O(n): linear search, one pass over an array","O(n log n): merge sort, quick sort average, std::sort","O(n^2): bubble, insertion and selection sort"]},
  {h:"Arrays and vector",
   p:["An array is a block of contiguous memory, so indexing is one multiplication and one addition: O(1). That is its whole advantage, and it is a large one. Its cost is that inserting or deleting in the middle shifts everything after it, which is O(n), and that a raw array cannot grow.",
      "std::vector is a growable array. It keeps a size and a capacity, and when push_back finds the buffer full it allocates a bigger one, copies, and frees the old. Doubling the capacity each time is what makes the average cost of push_back O(1) even though some individual calls are O(n).",
      "vector<bool> aside, a vector stores its elements contiguously, so it works with every algorithm that expects a range, and it is the default container in modern C++ unless you have a reason for another."],
   f:["v.size(), v.empty(), v.push_back(x), v.pop_back()","v[i] no bounds check, v.at(i) throws std::out_of_range","v.reserve(n) sets capacity without changing size"]},
  {h:"Strings",
   p:["std::string is a vector of characters with text operations on top. size() and length() are the same thing, + concatenates, == compares content rather than addresses, and substr and find do the obvious work.",
      "Reading a whole line with spaces needs getline, because >> stops at the first space. That one difference is behind most of the wrong answers to \"read a name\" questions."],
   f:["std::string s = \"hello\";  s.size() == 5","s.substr(1, 3) is \"ell\", positions start at 0","s.find(\"ll\") returns 2, or std::string::npos","std::getline(std::cin, s) reads spaces"]},
  {h:"Searching, with and without the library",
   p:["Linear search is O(n) and needs nothing. Binary search is O(log n) and needs the range sorted. On a sorted vector the standard library gives you binary_search, lower_bound and upper_bound, and lower_bound is the one you usually want because it tells you where the key would go as well as whether it is there.",
      "std::find is a linear search that works on anything with iterators, which is why it is the fallback when the range is not sorted."],
   code:[{t:"search.cpp",r:"g++ -std=c++17 search.cpp -o search && ./search",c:`#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a = {3, 8, 12, 19, 25, 31, 40};

    bool present = std::binary_search(a.begin(), a.end(), 19);
    auto it = std::lower_bound(a.begin(), a.end(), 20);
    std::cout << "19 present: " << present << '\\n';
    if (it != a.end()) std::cout << "first element >= 20 is " << *it << '\\n';

    auto linear = std::find(a.begin(), a.end(), 31);
    std::cout << "31 at index " << std::distance(a.begin(), linear) << '\\n';
    return 0;
}`}]},
  {h:"Sorting, and why std::sort is the answer",
   p:["std::sort is an introsort: quick sort that switches to heap sort when the recursion gets too deep and to insertion sort on small ranges. That gives O(n log n) in the average and the worst case, which the plain quick sort cannot promise.",
      "Write the simple sorts once by hand so you can answer an exam question, then use std::sort in every program you actually write. Sorting is also the first step of many other algorithms: binary search, deduplication, and greedy interval problems all start with a sort.",
      "A comparison sort cannot beat O(n log n) in the worst case, which is why counting sort and radix sort, which are not comparison sorts, are worth knowing about for small integer keys."],
   list:["Bubble: O(n^2), swap adjacent, good for teaching only","Insertion: O(n^2), O(n) on nearly sorted data, good for small arrays","Selection: O(n^2), the minimum number of swaps","Merge: O(n log n), stable, needs O(n) extra space","Quick: O(n log n) average, O(n^2) worst, in place","std::sort: O(n log n) guaranteed, not stable; std::stable_sort keeps equal elements in order"]},
  {h:"Linked lists",
   p:["A linked list stores each element in its own node with a pointer to the next. Inserting at the front is O(1), inserting after a node you already hold is O(1), and finding that node is O(n). There is no indexing: reaching element i means walking i nodes.",
      "The trade against a vector is exact: a vector gives O(1) access and O(n) insertion in the middle; a list gives O(1) insertion once you are there and O(n) access. On modern hardware a vector is usually faster even for insertion, because contiguous memory is cache friendly, which is why the list is the less used of the two in practice.",
      "The classic mistakes are losing the head pointer while freeing, and not freeing at all. The destructor in the program below walks the list and deletes each node."],
   code:[{t:"linked_list.cpp",r:"g++ -std=c++17 linked_list.cpp -o list && ./list",c:`#include <iostream>

struct Node {
    int data;
    Node* next;
};

class SinglyList {
public:
    SinglyList() : head(nullptr) {}
    ~SinglyList() { clear(); }

    void pushFront(int value) { head = new Node{value, head}; }

    void append(int value) {
        Node* node = new Node{value, nullptr};
        if (!head) { head = node; return; }
        Node* p = head;
        while (p->next) p = p->next;
        p->next = node;
    }

    bool remove(int value) {
        Node** cur = &head;
        while (*cur && (*cur)->data != value) cur = &(*cur)->next;
        if (!*cur) return false;
        Node* dead = *cur;
        *cur = dead->next;
        delete dead;
        return true;
    }

    void print() const {
        for (Node* p = head; p; p = p->next) std::cout << p->data << ' ';
        std::cout << '\\n';
    }

    void clear() {
        while (head) { Node* next = head->next; delete head; head = next; }
    }

private:
    Node* head;
};

int main() {
    SinglyList list;
    list.append(10); list.append(20); list.append(30);
    list.pushFront(5);
    list.print();
    std::cout << "removed 20: " << list.remove(20) << '\\n';
    list.print();
    return 0;
}`}],
   note:"remove uses a pointer to the pointer, which avoids a special case for deleting the head. That trick is worth reading twice: cur starts at &head and becomes &node->next as it walks."},
  {h:"Stacks, queues and hashing from the library",
   p:["std::stack and std::queue are adaptors: they wrap a container and expose only the operations their discipline allows. A stack has push, pop and top; a queue has push, pop, front and back. Neither lets you index into the middle, which is the point.",
      "std::unordered_map is a hash table: it maps a key to a value in O(1) on average. It stores the pairs in buckets chosen by hashing the key, and two keys can land in the same bucket, which is a collision. Chaining keeps a list per bucket; open addressing probes for the next free slot. A bad hash function turns the O(1) into O(n), which is why the worst case is worth stating in an answer.",
      "std::map is the ordered version, backed by a balanced tree, O(log n) per operation, and it keeps the keys sorted. Choose unordered_map for lookup speed, map when you need order."],
   code:[{t:"containers.cpp",r:"g++ -std=c++17 containers.cpp -o containers && ./containers",c:`#include <iostream>
#include <queue>
#include <stack>
#include <string>
#include <unordered_map>

int main() {
    std::stack<int> st;
    st.push(1); st.push(2); st.push(3);
    while (!st.empty()) { std::cout << st.top() << ' '; st.pop(); }
    std::cout << '\\n';

    std::queue<std::string> q;
    q.push("first"); q.push("second");
    std::cout << q.front() << " then " << q.back() << '\\n';
    q.pop();
    std::cout << "after pop " << q.front() << '\\n';

    std::unordered_map<std::string, int> marks;
    marks["Ananya"] = 72;
    marks["Rahul"] = 65;
    marks["Ananya"] += 8;
    std::cout << "Ananya " << marks["Ananya"] << ", entries " << marks.size() << '\\n';
    return 0;
}`}],
   note:"marks[\"Ananya\"] += 8 works because operator[] inserts a default value if the key is missing. Use .at() or .find() when you want to know whether the key was already there."}
 ]},

/* ---------- Past the syllabus 4: trees, graphs and DP ---------- */
x12cs9:{
 intro:"This is the second half of a data structures course, and the part that shows up in interviews and in the first year of a B.Tech. Trees give you ordered search in log time, graphs model every network problem, and dynamic programming is the technique that turns an exponential answer into a linear one.",
 objectives:["Traverse a binary tree in inorder, preorder and postorder and say what each is for","Insert, search and delete in a binary search tree and state the cost","Use a heap and a priority queue","Explain in outline what an AVL or red-black tree keeps balanced","Represent a graph as a list and a matrix, and traverse it with BFS and DFS","Explain Dijkstra's algorithm and why it needs non negative weights","Write a recursive backtracking solution and say what prunes it","Recognise a problem that dynamic programming solves and write both the memoised and the tabulated version"],
 formulas:["Binary tree of n nodes: height between log2(n+1)-1 and n-1","Balanced BST: search, insert, delete all O(log n)","Unbalanced BST: O(n) worst case, which is a linked list in disguise","Heap: insert O(log n), remove top O(log n), peek O(1)","BFS and DFS: O(V + E) with an adjacency list","Dijkstra with a priority queue: O((V + E) log V)","Fibonacci: naive recursion O(2^n), memoised and tabulated O(n)"],
 sections:[
  {h:"Trees and the three traversals",
   p:["A tree is a set of nodes where each node has one parent and any number of children, except the root which has none. In a binary tree each node has at most two children. The height is the number of edges on the longest path from the root to a leaf, and a balanced tree keeps it near log2(n).",
      "Inorder visits left, node, right. On a binary search tree that produces the keys in sorted order, which is why it is the traversal worth memorising. Preorder visits node, left, right, and is what you use to copy a tree or serialise it. Postorder visits left, right, node, and is what you use to free it, because children go before their parent."],
   code:[{t:"bst.cpp",r:"g++ -std=c++17 bst.cpp -o bst && ./bst",c:`#include <iostream>

struct Node {
    int key;
    Node* left;
    Node* right;
};

Node* insert(Node* root, int key) {
    if (!root) return new Node{key, nullptr, nullptr};
    if (key < root->key) root->left = insert(root->left, key);
    else if (key > root->key) root->right = insert(root->right, key);
    return root;
}

void inorder(const Node* root) {
    if (!root) return;
    inorder(root->left);
    std::cout << root->key << ' ';
    inorder(root->right);
}

bool search(const Node* root, int key) {
    while (root) {
        if (key == root->key) return true;
        root = key < root->key ? root->left : root->right;
    }
    return false;
}

void destroy(Node* root) {
    if (!root) return;
    destroy(root->left);
    destroy(root->right);
    delete root;
}

int main() {
    Node* root = nullptr;
    for (int key : {50, 30, 70, 20, 40, 60, 80}) root = insert(root, key);
    std::cout << "inorder: ";
    inorder(root);
    std::cout << '\\n';
    std::cout << "search 40: " << search(root, 40) << ", search 45: " << search(root, 45) << '\\n';
    destroy(root);
    return 0;
}`}],
   note:"destroy is postorder, and it must be: freeing a node before its children would lose the pointers to them."},
  {h:"Why balanced trees exist",
   p:["A binary search tree gives O(log n) only while it is balanced. Insert 1 to 1000 in order into a plain BST and every node has only a right child: the tree is a linked list, the height is n, and search is O(n). The keys were sorted, which is exactly the input that breaks it.",
      "An AVL tree keeps the heights of the two subtrees of every node within one, and fixes a violation with a rotation after each insert or delete. A red-black tree keeps a colour on each node and a looser balance, which makes insertion cheaper and is why most standard libraries use it. You are not expected to implement either by hand in a first course, but you are expected to say what problem they solve and what the cost of a rotation is: O(1) for the rotation itself."],
   list:["AVL: strict balance, height difference at most 1, more rotations","Red-black: looser balance, fewer rotations, what std::map uses","Both guarantee O(log n) for search, insert and delete","A heap is not a search tree: it gives the smallest or largest in O(1) but cannot search"]},
  {h:"Heaps and priority queues",
   p:["A heap is a complete binary tree stored in an array, where every parent is smaller than its children (a min heap) or larger (a max heap). The root is therefore the extreme element, which is what a priority queue needs. Insert sifts up, removing the top sifts down, and both are O(log n).",
      "std::priority_queue is a max heap by default. To get a min heap, pass std::greater as the comparison, which reads backwards until you have seen it once. This is the structure behind Dijkstra, behind task scheduling, and behind the top-k problem."],
   code:[{t:"heap.cpp",r:"g++ -std=c++17 heap.cpp -o heap && ./heap",c:`#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::priority_queue<int> maxHeap;
    for (int x : {5, 1, 9, 3}) maxHeap.push(x);
    while (!maxHeap.empty()) { std::cout << maxHeap.top() << ' '; maxHeap.pop(); }
    std::cout << '\\n';

    std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;
    for (int x : {5, 1, 9, 3}) minHeap.push(x);
    while (!minHeap.empty()) { std::cout << minHeap.top() << ' '; minHeap.pop(); }
    std::cout << '\\n';
    return 0;
}`}]},
  {h:"Graphs: two representations and two traversals",
   p:["A graph is a set of vertices and a set of edges, directed or undirected, weighted or not. The adjacency matrix is an n by n grid where a cell says whether an edge exists: O(1) edge lookup, O(n squared) memory. The adjacency list stores a list of neighbours per vertex: O(V + E) memory, and it is what you use for anything large.",
      "Breadth first search uses a queue and visits in order of distance from the start, so it finds the shortest path in an unweighted graph. Depth first search uses a stack, or recursion, and goes as deep as it can before backing up; it is what you use for cycle detection, topological order and connected components. Both are O(V + E) on an adjacency list.",
      "Mark a vertex when you enqueue it, not when you dequeue it. Marking on dequeue lets the same vertex enter the queue several times, which is the most common bug in a hand written BFS."],
   code:[{t:"bfs.cpp",r:"g++ -std=c++17 bfs.cpp -o bfs && ./bfs",c:`#include <iostream>
#include <queue>
#include <vector>

int main() {
    int n = 6;
    std::vector<std::vector<int>> adj(n);
    auto addEdge = [&adj](int u, int v) { adj[u].push_back(v); adj[v].push_back(u); };

    addEdge(0, 1); addEdge(0, 2); addEdge(1, 3); addEdge(2, 4); addEdge(3, 5);

    std::vector<int> dist(n, -1);
    std::queue<int> q;
    dist[0] = 0;
    q.push(0);
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.push(v); }
        }
    }
    for (int i = 0; i < n; ++i) std::cout << "node " << i << " distance " << dist[i] << '\\n';
    return 0;
}`}]},
  {h:"Dijkstra, and what it cannot do",
   p:["Dijkstra finds the shortest path from one source to every other vertex in a graph with non negative weights. It keeps a distance for each vertex, repeatedly takes the unvisited vertex with the smallest distance from a priority queue, and relaxes its edges: if going through this vertex is shorter, update the neighbour.",
      "It fails on negative weights, because the greedy step assumes that once a vertex is taken out with the smallest distance, nothing later can improve it. With a negative edge that is false. For negative weights you need Bellman-Ford, which is slower and can also detect a negative cycle.",
      "The version below uses a priority queue and the lazy deletion trick: instead of decreasing a key, push the new distance and skip stale entries when they come out."],
   code:[{t:"dijkstra.cpp",r:"g++ -std=c++17 dijkstra.cpp -o dijkstra && ./dijkstra",c:`#include <iostream>
#include <limits>
#include <queue>
#include <utility>
#include <vector>

int main() {
    const int INF = std::numeric_limits<int>::max();
    int n = 5;
    std::vector<std::vector<std::pair<int, int>>> adj(n);
    auto addEdge = [&adj](int u, int v, int w) {
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    };
    addEdge(0, 1, 4); addEdge(0, 2, 1); addEdge(2, 1, 2); addEdge(1, 3, 1); addEdge(2, 3, 5);

    std::vector<int> dist(n, INF);
    using Item = std::pair<int, int>;
    std::priority_queue<Item, std::vector<Item>, std::greater<Item>> pq;
    dist[0] = 0;
    pq.push({0, 0});
    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push({dist[v], v});
            }
        }
    }
    for (int i = 0; i < n; ++i) std::cout << "0 to " << i << " = " << dist[i] << '\\n';
    return 0;
}`}],
   note:"Node 4 has no edge, so its distance stays at the maximum int. That is how an unreachable vertex shows up, and it is worth printing rather than hiding."},
  {h:"Recursion and backtracking",
   p:["A recursive function calls itself on a smaller version of the problem and needs a base case that stops it. Every backtracking algorithm is a recursion that builds a candidate one step at a time, abandons a step as soon as it cannot lead to a solution, and undoes it before trying the next.",
      "The eight queens problem is the standard example: place a queen in each row, reject a column that is attacked by an earlier queen, and recurse to the next row. The pruning is what makes it fast; without it you would try every arrangement of eight queens on sixty four squares."],
   code:[{t:"queens.cpp",r:"g++ -std=c++17 queens.cpp -o queens && ./queens",c:`#include <iostream>
#include <string>
#include <vector>

bool safe(const std::vector<int>& col, int row, int c) {
    for (int r = 0; r < row; ++r) {
        if (col[r] == c || std::abs(col[r] - c) == row - r) return false;
    }
    return true;
}

void solve(std::vector<int>& col, int row, int n, int& count) {
    if (row == n) { ++count; return; }
    for (int c = 0; c < n; ++c) {
        if (safe(col, row, c)) { col[row] = c; solve(col, row + 1, n, count); }
    }
}

int main() {
    for (int n : {4, 8}) {
        std::vector<int> col(n, -1);
        int count = 0;
        solve(col, 0, n, count);
        std::cout << n << " queens: " << count << " solutions\\n";
    }
    return 0;
}`}],
   note:"Four queens has 2 solutions and eight queens has 92. If your program prints something else, the diagonal test is usually the part that is wrong."},
  {h:"Dynamic programming",
   p:["Dynamic programming applies when a problem has overlapping subproblems and an optimal substructure: the same smaller problem is solved many times, and the best answer is built from the best answers to those smaller ones. Naive recursion recomputes them, which is why fib(50) by plain recursion takes longer than you would believe.",
      "Memoisation keeps the recursive shape and stores each answer the first time it is computed. Tabulation builds a table from the smallest case upwards, which removes the recursion and is usually faster and shorter. Both turn an exponential algorithm into one that is linear or quadratic in the size of the table.",
      "The skill is spotting the state. For a grid path count the state is the cell; for a knapsack it is the item and the remaining capacity; for the longest common subsequence it is the two prefixes. Once the state is right the recurrence usually writes itself."],
   code:[{t:"fib.cpp",r:"g++ -std=c++17 fib.cpp -o fib && ./fib",c:`#include <iostream>
#include <vector>

long long fibTab(int n) {
    if (n < 2) return n;
    std::vector<long long> f(n + 1);
    f[0] = 0; f[1] = 1;
    for (int i = 2; i <= n; ++i) f[i] = f[i - 1] + f[i - 2];
    return f[n];
}

int main() {
    std::cout << "fib(10) " << fibTab(10) << '\\n';
    std::cout << "fib(50) " << fibTab(50) << '\\n';
    return 0;
}`}],
   note:"fib(50) is 12586269025, which overflows a 32 bit int. That is why the return type here is long long, and it is the kind of detail that costs marks in a lab record."},
  {h:"What to do next, if you are going on to B.Tech CS",
   p:["Four things carry a first year computer science student further than any single language feature. Typing speed and a text editor you know. Git, because every lab and every team project assumes it. Linux, because the servers you will use run it. And the ability to read a stack trace and a compiler error without panic.",
      "After that, the two habits that compound: solve small problems regularly rather than reading about them, and build one real project that other people use, however small. A student who has shipped something can talk about trade-offs; a student who has only read about them cannot.",
      "For the paper in front of you, the priority is different: the syllabus units are 70 marks and this chapter is worth nothing in the exam. Use it for the interview and the first year, and do not let it eat the time the syllabus needs."],
   list:["Learn Git: clone, commit, branch, push, pull","Learn the shell: ls, cd, grep, pipes, permissions","Read: a data structures text for the theory, and the standard library reference for practice","Practise: a few small problems a week beats a marathon once a month","Build: one project you can show, with a README that says what it does"]}
 ]}
});

/* ---------- practice: MCQs, keyed by chapter ---------- */
Object.assign(MCQ, {

x12cs1:[
 ["Which of these is not a feature of object oriented programming?","Data hiding","Inheritance","Pointer arithmetic","Polymorphism",2,"Pointer arithmetic is a C feature. The four OOP features are abstraction, encapsulation, inheritance and polymorphism."],
 ["A class that contains at least one pure virtual function is called","a concrete class","an abstract class","a friend class","a virtual base class",1,"A pure virtual function, written = 0, makes the class abstract: it cannot be instantiated, only derived from."],
 ["The destructor of an object is called","when the object is declared","when the object goes out of scope","when the program starts","only if you call it",1,"The destructor runs automatically at the end of the object's scope, in the reverse order of construction."],
 ["The correct signature of a copy constructor for class Student is","Student(Student s)","Student(const Student& s)","void Student(Student& s)","Student& Student(Student s)",1,"A copy constructor takes a reference to the same class. Taking it by value would need a copy to make the copy, which cannot work."],
 ["In public derivation, a public member of the base class becomes","private in the derived class","protected in the derived class","public in the derived class","inaccessible",2,"Public derivation preserves the access levels. Private derivation turns public and protected members into private members of the derived class."],
 ["A file opened with ios::app","is emptied first","is opened for reading only","appends to the existing content","creates a binary file",2,"ios::app moves the write position to the end of the file, so existing content survives. Plain ofstream truncates the file."],
 ["To release an array allocated with new int[n], you write","delete p;","delete[] p;","free(p);","p = nullptr;",1,"new[] pairs with delete[]. Using plain delete on an array is undefined behaviour."],
 ["By default, the members of a class in C++ are","public","private","protected","static",1,"In a class the default access is private. In a struct it is public."],
 ["The this pointer inside a member function points to","the base class","the current object","the class itself","the previous object",1,"this holds the address of the object the function was called on, which is why *this can be returned."],
 ["Run time polymorphism in C++ is achieved by","function overloading","operator overloading","virtual functions","templates",2,"Overloading and templates are resolved at compile time. A virtual function is resolved at run time from the actual object type."]
],

x12cs2:[
 ["A data structure that follows LIFO is a","queue","stack","linked list","tree",1,"A stack removes the most recently added element first: last in, first out."],
 ["If the base address of an array is 1000 and each element takes 4 bytes, the address of A[5] is","1020","1019","1024","1005",0,"A[i] = base + i x w = 1000 + 5 x 4 = 1020."],
 ["Binary search can be applied only when the array is","empty","sorted","of even length","stored as a linked list",1,"Binary search decides which half to discard by comparing with the middle element, which requires order."],
 ["The time complexity of binary search on n sorted elements is","O(1)","O(log n)","O(n)","O(n log n)",1,"The range halves each step, so the number of comparisons is about log2(n)."],
 ["Stack overflow occurs when","pop is called on an empty stack","push is called on a full stack","the stack is created","two stacks are used",1,"Pushing onto a full stack overflows it. Popping an empty stack is underflow."],
 ["A circular queue is used because","it is faster than a linear queue","it reuses the space freed at the front","it needs no rear pointer","it sorts the elements",1,"In a linear array queue the front index only moves forward, so the cells behind it are wasted. The modulus wraps the indices."],
 ["Which of these is a non linear data structure?","Array","Stack","Queue","Tree",3,"A tree has one parent and many children, so its elements do not form a single sequence."],
 ["In insertion sort, the best case time complexity, when the array is already sorted, is","O(1)","O(n)","O(n log n)","O(n^2)",1,"Each element is compared once with its left neighbour and no shifting happens, so one pass is enough."],
 ["In a queue, insertion takes place at the","front","rear","middle","top",1,"A queue inserts at the rear and deletes from the front: first in, first out."],
 ["In a two dimensional array stored in row major order, the element A[i][j] of an array with c columns is at","base + (i x c + j) x w","base + (j x c + i) x w","base + (i + j) x w","base + i x j x w",0,"Row major stores a full row first, so the offset is the row index times the number of columns plus the column index."]
],

x12cs3:[
 ["The number of attributes in a relation is called its","cardinality","degree","domain","tuple",1,"Degree is the number of columns. Cardinality is the number of rows."],
 ["A key that can uniquely identify a tuple but was not chosen as the primary key is called","a foreign key","an alternate key","a super key","a composite key",1,"All candidate keys are eligible; the one chosen is the primary key and the rest are alternate keys."],
 ["A primary key","may contain null values","cannot contain null values","must be numeric","must be the first column",1,"A primary key identifies a row, so it cannot be null and cannot repeat."],
 ["Which of these is a DDL command?","INSERT","UPDATE","CREATE","SELECT",2,"CREATE, ALTER and DROP define structures. INSERT, UPDATE, DELETE and SELECT work on rows."],
 ["HAVING is used","to filter rows before grouping","to filter groups after GROUP BY","instead of ORDER BY","to join two tables",1,"WHERE filters rows before the groups are formed; HAVING filters the groups afterwards."],
 ["Which aggregate function counts the rows of a table?","SUM(*)","COUNT(*)","MAX(*)","AVG(*)",1,"COUNT(*) counts rows. COUNT(column) counts only the rows where that column is not null."],
 ["The relational algebra operation that selects columns is","selection","projection","union","join",1,"Projection, written pi, keeps the named columns. Selection, written sigma, keeps the rows that satisfy a condition."],
 ["A Cartesian product of a table with 3 rows and a table with 4 rows gives","7 rows","12 rows","3 rows","4 rows",1,"Every row of the first pairs with every row of the second: 3 x 4 = 12."],
 ["CHAR differs from VARCHAR2 in that CHAR","stores variable length text","pads the value to a fixed length","cannot store numbers","cannot be a primary key",1,"CHAR is fixed length and pads with spaces; VARCHAR2 stores exactly what you give it."],
 ["An equi join is written in SQL as","two tables in FROM and an equality in WHERE","GROUP BY on the key","UNION of two SELECTs","ORDER BY the key",0,"An equi join matches rows where a column of one table equals a column of the other, which is a product plus a condition."]
],

x12cs4:[
 ["A + A' equals","0","1","A","A'",1,"A variable OR its complement is always true, which is the complement law."],
 ["DeMorgan's theorem states that (A + B)' equals","A' + B'","A' . B'","A . B","A + B",1,"The complement of a sum is the product of the complements."],
 ["Which gate is called a universal gate?","AND","OR","NAND","XOR",2,"NAND alone can build NOT, AND and OR, so any circuit can be made from it. NOR is the other universal gate."],
 ["In a Karnaugh map, a group of four adjacent cells removes","one variable","two variables","three variables","no variable",1,"A group of 2 removes one variable, a group of 4 removes two, a group of 8 removes three."],
 ["The dual of A + 0 = A is","A . 1 = A","A + 1 = 1","A . 0 = 0","A + A = A",0,"Duality swaps AND with OR and 0 with 1, giving A . 1 = A."],
 ["The absorption law gives A + AB =","AB","A","B","A + B",1,"A absorbs the term AB, because whenever A is true the sum is true regardless of B."],
 ["An XOR gate gives output 1 when","both inputs are 1","both inputs are 0","the inputs are different","the inputs are the same",2,"Exclusive OR is true when exactly one input is true."],
 ["The canonical SOP form of a function is built from","the rows where the output is 0","the rows where the output is 1","the don't care rows","the number of variables",1,"Each minterm is 1 for exactly one row, so the sum of the minterms where the output is 1 describes the function."],
 ["A truth table for 3 variables has","6 rows","8 rows","9 rows","4 rows",1,"The number of rows is 2 to the power of the number of variables: 2^3 = 8."],
 ["(A')' equals","0","1","A","A'",2,"Involution: complementing twice returns the original value."]
],

x12cs5:[
 ["ARPANET, the first packet switching network, began in","1959","1969","1979","1989",1,"ARPANET started in 1969 with four nodes; TCP/IP was adopted as the common protocol in 1983."],
 ["In packet switching","a dedicated path is reserved for the whole call","data is split into packets that are routed independently","no addressing is needed","the message must arrive in order",1,"Each packet carries its destination and may take a different route; the destination reassembles them."],
 ["The device that connects two different networks and forwards by IP address is a","hub","switch","router","repeater",2,"A switch forwards inside one network by MAC address; a router forwards between networks by IP address."],
 ["In a star topology, the failure of the central device","affects only one computer","affects the whole network","has no effect","improves performance",1,"Every device connects to the centre, so the centre is a single point of failure."],
 ["Which protocol is used to send mail?","POP3","SMTP","FTP","HTTP",1,"SMTP sends, POP3 and IMAP retrieve. The mnemonic is that you push with SMTP."],
 ["Compared with copper cable, optical fibre","is affected more by electrical interference","carries more data over longer distances","is cheaper to install","cannot be used in LANs",1,"Light in glass is immune to electrical interference and carries far more bandwidth over longer runs."],
 ["A cookie is","a virus","a small file a website stores in the browser","a hardware device","a network protocol",1,"Cookies let a site remember state between requests, which is useful and also a privacy consideration."],
 ["A firewall","encrypts every file on the disk","filters network traffic by rule","removes viruses from email","compresses data",1,"A firewall allows or blocks traffic according to rules; it is not antivirus software."],
 ["A LAN covers","a city","a building or campus","a country","the whole Internet",1,"LAN is local, MAN is a city, WAN spans countries."],
 ["Open source software means","the software is free of cost","the source code is available and may be modified and redistributed","the software has no licence","the software cannot be sold",1,"Open source is about the licence and the source, not the price. Free software is about freedom, not cost."]
]
});

Object.assign(MCQ, {

x12cs6:[
 ["The standard header for console input and output in C++ is","iostream.h","iostream","stdio.h","conio.h",1,"The standard library headers dropped the .h and moved their names into the std namespace."],
 ["getch() is","part of standard C++","a Borland extension from conio.h","a standard library function in iostream","a C++17 feature",1,"conio.h and its functions were never part of the C++ standard, which is why a Turbo program does not compile on g++."],
 ["In standard C++, the return type of main must be","void","int","auto","char",1,"main returns int, and returning 0 means the program succeeded."],
 ["auto in C++ means","the type is decided at run time","the type is deduced by the compiler at compile time","the variable is untyped","the variable cannot change",1,"auto is static typing with inference: the type is fixed once, at compile time."],
 ["The correct range-for loop over a vector of strings is","for (int i = 0; i < v.size(); i++)","for (const auto& s : v)","for (s : v)","foreach (s in v)",1,"The range-for reads every element; taking it by const reference avoids copying each string."],
 ["To compile one file as C++17 with warnings, the command is","g++ -std=c++17 -Wall -Wextra hello.cpp -o hello","gcc hello.cpp","g++ -std=c++98 hello.cpp","g++ hello.cpp -o hello -lm",0,"-std=c++17 selects the standard, -Wall -Wextra turn on warnings, and -o names the output file."],
 ["std::vector push_back has amortised time complexity","O(1)","O(log n)","O(n)","O(n^2)",0,"Occasionally the buffer is reallocated and everything is copied, but doubling the capacity keeps the average constant."],
 ["A comparison between an int and a size() result produces a warning because","size() returns unsigned","int is deprecated","the comparison is always false","size() is not a number",0,"size() returns an unsigned type, so the int is converted and a negative value would wrap. Use static_cast or std::size_t."],
 ["std::string knows its own length through","strlen(s)","s.size()","s.length only on Windows","sizeof(s)",1,"size() and length() are the same call, and both are O(1)."],
 ["Which line is standard C++ and compiles with g++?","#include <iostream.h>","void main() { }","std::cout << \"ok\\n\";","clrscr();",2,"The first two are Turbo style, clrscr needs conio.h, and only the third is standard."]
],

x12cs7:[
 ["RAII means","a resource is acquired in a constructor and released in a destructor","the program allocates all memory at start up","the compiler removes unused variables","a class has no destructor",0,"Because the destructor runs on every exit path, including during stack unwinding after an exception, the release cannot be skipped."],
 ["The rule of three says that if a class needs a destructor, it probably also needs","a default constructor and a friend function","a copy constructor and a copy assignment operator","a virtual function and a template","a static member and a constant",1,"If the default copy is wrong for the destructor's resource, it is wrong in both of the copy operations too."],
 ["The copy assignment operator conventionally returns","void","ClassName","ClassName&","bool",2,"Returning a reference to the object allows chaining, and matches the built in types."],
 ["A base class destructor must be virtual when","the class has no data members","objects are deleted through a base class pointer","the class is a template","the class has a constructor",1,"Without a virtual destructor, delete through a base pointer runs only the base destructor, and the derived part leaks."],
 ["The override keyword","creates a new function in the derived class","asks the compiler to check that the function really overrides a base function","makes the function virtual","makes the function private",1,"If the signature does not match, override turns a silent bug into a compiler error."],
 ["A template function is instantiated","at run time for each call","at compile time for each type used","once, for the first type used","never",1,"The compiler generates a version per type, so there is no run time cost and no casting."],
 ["std::unique_ptr expresses","shared ownership","exclusive ownership of one object","a weak reference","a raw pointer with no ownership",1,"A unique_ptr cannot be copied, only moved, which is exactly exclusive ownership. shared_ptr is the shared version."],
 ["The worst case complexity of std::sort is","O(n)","O(n log n)","O(n^2)","O(log n)",1,"std::sort is an introsort: it falls back to heap sort when the quick sort recursion gets too deep, so the quadratic case is avoided."],
 ["Inheritance models","a has-a relationship","an is-a relationship","a uses-a relationship","no relationship",1,"A Circle is a Shape, so inheritance fits. A Car has an Engine, which is composition."],
 ["A class with a pure virtual function","can be instantiated","cannot be instantiated","must be a template","cannot have a constructor",1,"It is abstract: you derive from it and implement the pure virtual functions before you can create objects."]
],

x12cs8:[
 ["The average time complexity of searching in std::unordered_map is","O(1)","O(log n)","O(n)","O(n log n)",0,"Hashing gives a constant time average. The worst case is O(n) when every key lands in the same bucket."],
 ["Inserting an element in the middle of a std::vector costs","O(1)","O(log n)","O(n)","O(n log n)",2,"Everything after the insertion point has to move one place to the right."],
 ["A hash collision is","two keys hashing to the same bucket","a key that cannot be hashed","an empty bucket","a deleted key",0,"Collisions are handled by chaining, a list per bucket, or by open addressing, probing for the next free slot."],
 ["Which sort is stable?","Quick sort","Heap sort","Merge sort","Selection sort",2,"Merge sort keeps equal elements in their original order, which matters when you sort by a second key."],
 ["Reaching element i in a singly linked list costs","O(1)","O(log n)","O(n)","O(n log n)",2,"There is no index, so you walk i nodes from the head."],
 ["push and pop on a std::stack are","O(1)","O(log n)","O(n)","O(n log n)",0,"Both touch only the top element."],
 ["std::lower_bound requires the range to be","empty","sorted","of even length","a linked list",1,"It is a binary search, so the range must be ordered by the same comparison."],
 ["The advantage of a linked list over a vector is","constant time access by index","constant time insertion at a known position","less memory per element","better cache behaviour",1,"Insertion at a node you already hold is a pointer change. Access by index and cache behaviour are both worse than a vector."],
 ["An algorithm that is O(n log n) will, for large n, be slower than","an O(n^2) algorithm","an O(n) algorithm","an O(2^n) algorithm","none of these",1,"The growth order decides it: n log n grows faster than n and slower than n squared."],
 ["std::find is","a binary search","a linear search that works on any iterator range","only for sorted vectors","a hash lookup",1,"It compares each element in turn, which is why it works on unsorted data and costs O(n)."]
],

x12cs9:[
 ["An inorder traversal of a binary search tree visits the keys","in random order","in sorted order","in reverse sorted order","level by level",1,"Left subtree, node, right subtree: on a BST that is ascending order."],
 ["Searching in a balanced binary search tree costs","O(1)","O(log n)","O(n)","O(n log n)",1,"The height of a balanced tree is about log2(n), and a search follows one path down."],
 ["Breadth first search uses","a stack","a queue","a heap","a hash table",1,"BFS needs first in first out order so that vertices are visited in order of distance."],
 ["Depth first search can be written with","a queue","recursion or an explicit stack","a heap","a hash table",1,"DFS goes as deep as it can, which is exactly what the call stack or an explicit stack gives you."],
 ["Dijkstra's algorithm gives wrong answers when the graph has","too many edges","negative edge weights","cycles","disconnected vertices",1,"The greedy step assumes the smallest tentative distance is final, which a negative edge can contradict."],
 ["Inserting into a heap costs","O(1)","O(log n)","O(n)","O(n log n)",1,"The new element sifts up at most the height of the tree, which is log2(n)."],
 ["std::priority_queue by default is","a min heap","a max heap","a sorted vector","a hash table",1,"The default comparison is std::less, so the largest element is on top. Pass std::greater for a min heap."],
 ["Dynamic programming applies when a problem has","no repeated work","overlapping subproblems and optimal substructure","negative weights","no base case",1,"Storing the answer to each subproblem is only worth it when the same subproblem is needed more than once."],
 ["Naive recursive computation of the nth Fibonacci number costs","O(n)","O(n log n)","O(2^n)","O(n^2)",2,"Each call branches into two, so the number of calls grows exponentially. Memoising makes it O(n)."],
 ["An adjacency list for a graph with V vertices and E edges uses memory","O(V^2)","O(V + E)","O(E^2)","O(1)",1,"Each vertex stores only its own neighbours, unlike the adjacency matrix which always stores V squared cells."]
]
});

/* ---------- definitions for the recall cards ---------- */
Object.assign(DEFS, {

x12cs1:[
 ["Class","A user defined type that binds data members and member functions into one unit, with access control."],
 ["Object","A variable of a class type: the instance that actually holds the data in memory."],
 ["Encapsulation","Wrapping data and the functions that operate on it inside one unit, so the data cannot be touched from outside except through those functions."],
 ["Data hiding","Making the data private or protected so that only the class's own member functions can access it."],
 ["Constructor","A member function with the class's name and no return type, called automatically when an object is created."],
 ["Destructor","A member function named with a tilde before the class name, taking no arguments, called automatically when the object's scope ends."],
 ["Copy constructor","A constructor that takes a reference to an object of the same class and builds a new object as a copy of it."],
 ["Pure virtual function","A virtual function declared with = 0 and no body in the base class, which makes the class abstract."],
 ["Polymorphism","The ability of one function name or operator to behave differently for different types, resolved at compile time by overloading or at run time by virtual functions."],
 ["Self referential structure","A structure that contains a pointer to its own type, which is how linked list and tree nodes are built."]
],

x12cs2:[
 ["Data structure","A way of organising data in memory so that the operations on it can be carried out efficiently."],
 ["Linear data structure","A structure whose elements form a sequence, each with one predecessor and one successor, such as an array, stack, queue or linked list."],
 ["Stack","A linear structure that follows LIFO: insertion and deletion both take place at one end, the top."],
 ["Queue","A linear structure that follows FIFO: insertion at the rear, deletion at the front."],
 ["Circular queue","A queue over an array in which the rear and front indices wrap around with the modulus operator, so the space freed at the front is reused."],
 ["Overflow","The condition of pushing onto a stack, or inserting into a queue, that is already full."],
 ["Underflow","The condition of popping from a stack, or deleting from a queue, that is already empty."],
 ["Infix and postfix","Infix places the operator between its operands, as in A+B; postfix places it after, as in AB+, so no brackets are needed."]
],

x12cs3:[
 ["Relation","A table of rows and columns in the relational model, with a name and a set of attributes."],
 ["Tuple","One row of a relation."],
 ["Attribute","One column of a relation, the property being recorded."],
 ["Degree","The number of attributes in a relation, which is the number of columns."],
 ["Cardinality","The number of tuples in a relation, which is the number of rows."],
 ["Primary key","An attribute or minimal set of attributes that uniquely identifies each tuple and cannot be null."],
 ["Alternate key","A candidate key that was not chosen as the primary key."],
 ["Foreign key","An attribute in one relation that refers to the primary key of another, used to link the two tables."],
 ["DDL and DML","Data definition language defines structures, CREATE, ALTER, DROP. Data manipulation language works on rows, INSERT, UPDATE, DELETE, SELECT."]
],

x12cs4:[
 ["Boolean variable","A variable that can take only one of two values, 0 or 1."],
 ["Minterm","A product term that is 1 for exactly one row of a truth table, used to build the canonical SOP form."],
 ["Maxterm","A sum term that is 0 for exactly one row of a truth table, used to build the canonical POS form."],
 ["Principle of duality","Swapping AND with OR, and 0 with 1, in a valid Boolean identity gives another valid identity."],
 ["Universal gate","A gate from which every other gate can be built: NAND and NOR are the two."],
 ["Karnaugh map","A grid arrangement of minterms in which adjacent cells differ in one variable, so that grouping adjacent 1s simplifies the expression."]
],

x12cs5:[
 ["Protocol","An agreed set of rules that two devices follow to exchange data."],
 ["Packet switching","A method in which a message is split into packets that travel independently and are reassembled at the destination."],
 ["Router","A device that forwards packets between different networks using IP addresses."],
 ["Topology","The arrangement of the devices and links in a network, such as bus, star or tree."],
 ["Firewall","Hardware or software that allows or blocks network traffic according to a set of rules."],
 ["Cookie","A small text file stored by a website in the browser so that the site can remember state between requests."],
 ["Web 2.0","The read and write web, in which users contribute content rather than only consuming it."]
],

x12cs6:[
 ["Standard C++","C++ as defined by the ISO standard, with the standard library headers and no compiler specific extensions such as conio.h."],
 ["Namespace","A named scope that groups identifiers; the standard library lives in std, which is why cout is written std::cout."],
 ["auto","A keyword that asks the compiler to deduce a variable's type from its initialiser, at compile time."],
 ["Range-for","A loop that visits every element of a container without an index, written for (const auto& x : container)."],
 ["Compile command","The g++ command that turns source into an executable, for example g++ -std=c++17 -Wall hello.cpp -o hello."]
],

x12cs7:[
 ["RAII","Resource acquisition is initialisation: a resource is acquired in a constructor and released in a destructor, so it is released on every exit path."],
 ["Deep copy","A copy that duplicates the resource a pointer points to, rather than copying the pointer itself."],
 ["Move constructor","A constructor that takes an rvalue reference and takes over another object's resources instead of copying them."],
 ["Virtual function","A member function whose implementation is chosen at run time from the actual object type."],
 ["Abstract class","A class with at least one pure virtual function, which cannot be instantiated."],
 ["Template","A function or class written for a type chosen later, instantiated by the compiler for each type used."],
 ["Iterator","An object that refers to an element of a container and can be advanced, used by the standard algorithms."]
],

x12cs8:[
 ["Time complexity","How the number of operations an algorithm performs grows with the input size, written in Big-O notation."],
 ["Amortised cost","The average cost of an operation over many calls, even when some individual calls are more expensive, as with vector push_back."],
 ["Hash collision","Two different keys producing the same bucket index in a hash table."],
 ["Chaining","Resolving a collision by keeping a list of entries in each bucket."],
 ["Stable sort","A sort that keeps equal elements in their original relative order."],
 ["Linked list","A linear structure in which each element is a node holding its data and a pointer to the next node."]
],

x12cs9:[
 ["Binary search tree","A binary tree in which every key in the left subtree is smaller than the node and every key in the right subtree is larger."],
 ["Heap","A complete binary tree stored in an array where every parent is smaller, or larger, than its children, giving constant time access to the extreme element."],
 ["Adjacency list","A graph representation that stores, for each vertex, a list of the vertices it is connected to."],
 ["Breadth first search","A traversal that visits all vertices at distance 1, then distance 2, using a queue, and finds shortest paths in an unweighted graph."],
 ["Dijkstra's algorithm","A greedy shortest path algorithm for graphs with non negative weights, repeatedly settling the unsettled vertex with the smallest known distance."],
 ["Memoisation","Storing the result of each subproblem the first time it is computed so that later calls return it instead of recomputing."],
 ["Dynamic programming","A technique that solves a problem by combining the stored answers to overlapping subproblems."]
]
});
