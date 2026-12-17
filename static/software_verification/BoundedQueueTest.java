import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class BoundedQueueTest {
    @Test
    void testConstructor () {
        assertAll(
            // trying for negative ints
            () -> assertThrows(IllegalArgumentException.class, () -> new BoundedQueue(-1)),
            () -> assertThrows(IllegalArgumentException.class, () -> new BoundedQueue(Integer.MIN_VALUE)),

            // trying for positive ints
            () -> assertDoesNotThrow(() -> new BoundedQueue(1)),
            () -> assertDoesNotThrow(() -> new BoundedQueue(100_000)),

            // out of memory error can't create a huge object
            () -> assertThrows(OutOfMemoryError.class, () -> new BoundedQueue(Integer.MAX_VALUE))
        );
    }

    @Test
    void enQueue() {
        BoundedQueue bounded_queue = new BoundedQueue(10);

        // test case if object is null
        assertThrows(NullPointerException.class, () -> bounded_queue.enQueue(null));

        // loops through 0-9 and enqueues strings
        for (int i = 0; i < 10; i++) {
            int finalI = i;
            assertDoesNotThrow(() -> bounded_queue.enQueue(String.valueOf(finalI)));
        }

        // test case if object is null and overcapacity
        assertThrows(NullPointerException.class, () -> bounded_queue.enQueue(null));
        assertThrows(IllegalStateException.class, () -> bounded_queue.enQueue("55"));

        // loops through 0-9 dequeue strings
        for (int i = 0; i < 10; i++) {
            assertEquals(String.valueOf(i), bounded_queue.deQueue());
        }
    }

    @Test
    void deQueue() {
        BoundedQueue bounded_queue = new BoundedQueue(10);

        // test case if queue has no more items
        assertThrows(IllegalStateException.class, bounded_queue::deQueue);

        // loops through 0-9 and enqueues strings
        for (int i = 0; i < 10; i++) {
            bounded_queue.enQueue(String.valueOf(i));
        }

        // loops through 0-9 dequeue strings
        for (int i = 0; i < 10; i++) {
            assertEquals(String.valueOf(i), bounded_queue.deQueue());
        }

        // test case if queue has no more items
        assertThrows(IllegalStateException.class, bounded_queue::deQueue);
    }

    @Test
    void isEmpty() {
        BoundedQueue bounded_queue = new BoundedQueue(2);
        assertAll(
            // test empty queue
            () -> assertTrue(bounded_queue.isEmpty()),

            // test is not empty enqueue and dequeue items
            () -> bounded_queue.enQueue("1"),
            () -> assertFalse(bounded_queue.isEmpty()),
            () -> bounded_queue.enQueue("2"),
            () -> assertFalse(bounded_queue.isEmpty()),

            bounded_queue::deQueue,
            () -> assertFalse(bounded_queue.isEmpty()),
            bounded_queue::deQueue,
            () -> assertTrue(bounded_queue.isEmpty())
        );
    }

    @Test
    void isFull() {
        BoundedQueue bounded_queue = new BoundedQueue(2);

        assertAll(
            // test empty queue
            () -> assertFalse(bounded_queue.isFull()),

            // test is not full enqueue and dequeue items
            () -> bounded_queue.enQueue("1"),
            () -> assertFalse(bounded_queue.isFull()),

            () -> bounded_queue.enQueue("2"),
            () -> assertTrue(bounded_queue.isFull()),

            bounded_queue::deQueue,
            () -> assertFalse(bounded_queue.isFull()),
            bounded_queue::deQueue,
            () -> assertFalse(bounded_queue.isFull())
        );
    }

    @Test
    void testToString() {
        BoundedQueue bounded_queue = new BoundedQueue(20);
        StringBuilder example = new StringBuilder("[");

        // batch comparison
        for (int i = 0; i < 20; i++) {
            bounded_queue.enQueue(String.valueOf(i));
            example.append(i);
            assertEquals(example +  "]", bounded_queue.toString());
            example.append(", ");
        }

        // assert empty dequeue
        BoundedQueue bounded_queue_2 = new BoundedQueue(20);
        assertEquals("[]", bounded_queue_2.toString());


        // create a stack overflow error due to infinite recursion
        bounded_queue_2.enQueue(bounded_queue_2);
        assertThrows(StackOverflowError.class, bounded_queue_2::toString);
    }

    @Test
    void doubleAssign(){
        BoundedQueue bounded_queue = new BoundedQueue(1);
        BoundedQueue bounded_queue_2 = new BoundedQueue(1);

        bounded_queue.enQueue(bounded_queue_2);
        bounded_queue_2.enQueue(bounded_queue);

        bounded_queue.deQueue();
        bounded_queue_2.deQueue();

        // Testing to see if dequeue the object does not delete each other
        assertAll(
            () -> assertNotNull(bounded_queue),
            () -> assertNotNull(bounded_queue_2)
        );
    }
}