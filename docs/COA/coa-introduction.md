---
sidebar_position: 6
---

# Introduction to COA!

COA - Computer Organization and Architecture.


 Computer Organization and Architecture (COA) is a foundational subject in computer science and engineering that explains how computers work at both the conceptual and physical levels.

# Computer Architecture
This focuses on the design and functionality of a computer system from a programmer’s perspective:
- Instruction Set Architecture (ISA): Defines the commands a CPU can execute.
- Addressing Modes: Ways to access data stored in memory.
- Data Types & Formats: How numbers and characters are represented.
- Performance Metrics: Speed, throughput, and efficiency.
Think of it as the blueprint of a computer — what it should do.

# Computer Organization
This deals with the implementation details — how the architecture is physically realized:
- CPU Components: ALU (Arithmetic Logic Unit), control unit, registers.
- Memory Hierarchy: RAM, cache, virtual memory.
- I/O Systems: How data moves in and out of the computer.
- Microoperations: Low-level tasks like data transfer and arithmetic.
It’s like the construction of the blueprint — how it’s actually built.

🧪 Key Concepts You’ll Encounter

 - Von Neumann Architecture -> Single memory for instructions and data. Simple but slower.  
 - Harvard Architecture -> Separate memory for instructions and data. Faster and more efficient.  
 - RISC vs CISC -> RISC uses fewer, simpler instructions; CISC uses complex ones.  
 - Pipelining -> Overlapping instruction execution to boost performance.  
 - Cache Memory -> Fast memory that stores frequently used data.  



| Layers of Computer Organization &varr; |
|----------|
| Application Layer |
| Algorithm Layer    |
| High Language Layer |
| Operating System Layer    |
| Architecture Layer |
| Microarchitecture Layer    |
| Logic Layer |
| Transistor Layer    |



| Flow of execution &darr; |
|----------|
| High Level Language |
| Compiler  |
| Assembler |
| Linker  |
| Loader |
| Memory    |

# Review of Digital Electronics
```mermaid
graph TD;
    Digital-->Combinational;
    Digital-->Sequential;
```

# Top-level view
```mermaid
graph TD;
    ComputerOrganization-->Input/Output;
    ComputerOrganization-->CPU;
    ComputerOrganization-->MainMemory;

    CPU-->ALU;
    CPU-->Register;
    CPU-->CU;

    CU-->Sequencing_Logic;
    CU--->Control_Memory;


```

# Bus

Bus = Wire

 Types of Buses

 - Data Bus
 - Adress Bus
 - Control Bus



## Book Recommendations:-

- Computer Organization and Architecture by William Stallings
- Carl Hamacher's Computer Organization and architecture.
- Morris Mano (Rajiv Mall) > Digital Electronics.