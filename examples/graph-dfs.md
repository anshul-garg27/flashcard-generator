# Graph DFS (Depth-First Search)

**Used for:** Tree/graph traversal, finding connected components, topological sorting, cycle detection.

```python
def dfs(graph, start, visited=None):
    if visited is None:
        visited = set()
    
    visited.add(start)
    print(start)  # Process current node
    
    for neighbor in graph[start]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)
    
    return visited
```

**Problems:**
* LC 200. Number of Islands
* LC 133. Clone Graph
* LC 207. Course Schedule
