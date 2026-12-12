#ifndef MEMSTAT_H
#define MEMSTAT_H

struct memstat { 
    int free_pages; // freelist length at the snapshot
    int allocated_pages; // allocated_pages = total_allocs - total_frees
    uint64 total_allocs; // alloc counters since allocator initialization completed
    uint64 total_frees; // 
};

#endif