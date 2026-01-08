# Sliding Window Technique

**Used for:** Subarray problems, substring problems, finding minimum/maximum subarrays.

```java
int left = 0, right = 0;
int sum = 0;
int minLength = Integer.MAX_VALUE;

while (right < nums.length) {
    sum += nums[right];
    
    while (sum >= target) {
        minLength = Math.min(minLength, right - left + 1);
        sum -= nums[left];
        left++;
    }
    right++;
}
```

**Problems:**
* LC 209. Minimum Size Subarray Sum
* LC 3. Longest Substring Without Repeating Characters
* LC 76. Minimum Window Substring
