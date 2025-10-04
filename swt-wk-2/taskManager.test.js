const TaskManager = require('./taskManager');

describe('TaskManager', () => {
    let taskManager;

    beforeEach(() => {
        taskManager = new TaskManager();
    });

    test('should add a new task', () => {
        const task = taskManager.addTask("submit test cases");

        // assert: check the return task and then list internally 
        expect(task.title).toBe("submit test cases");
        expect(task.completed).toBe(false);
        expect(taskManager.getAllTasks()).toHaveLength(1);
    });
    
    // test 2: if the delete task functions works
    test("Throw error for non-existent tasks", () => {
        // expect an error when you try to complete a task that doesn't exist
        expect(() => taskManager.completeTask(23)).toThrow("Task not found");
    });

    test("delete all task", () => {
        const task = taskManager.addTask("Write unit tests in jest");
        taskManager.deleteTask(task.id);

        // assert: task list check if the tasks are empty using the list length
        expect(taskManager.getAllTasks()).toHaveLength(0);
    });

    // test: deletion of individual tasks
    test("delete individual task", ()=>{
        const task1 = taskManager.addTask("Buy Milk");
        const task2 = taskManager.addTask("Boil milk");
        const task3 = taskManager.addTask("Drink milk");

        taskManager.deleteTask(task1.id);
        taskManager.completeTask(task2.id)
        taskManager.completeTask(task3.id)
        

        // assert
        expect(taskManager.getAllTasks()).toHaveLength(2);
        expect(taskManager.getCompletedTasks()).toHaveLength(2);
    })



    // test: to check the completed tasks
    test("completed task", () => {
        const task = taskManager.addTask("join evening class");
        const task1 = taskManager.addTask("join evening class");
        taskManager.completeTask(task.id);
        taskManager.completeTask(task1.id);


        // assert: check the tasks that are completed
        expect(taskManager.getCompletedTasks()).toHaveLength(2);
        expect(taskManager.getAllTasks()).toHaveLength(2);
    });

    //test: that hands  multiple tasks.
    test("add multiple tasks", () => {
        taskManager.addTask("code in javascript ");
        taskManager.addTask("test using jest");
        taskManager.addTask("do system testing ");
        taskManager.addTask("deploy to production");

        // assert: check the length of the tasks
        expect(taskManager.getAllTasks()).toHaveLength(4);
    });

    // test: to chdelete a single task twice
    test("delete a single task twice", () =>{
        const task = taskManager.addTask("Visit the my brother");
        taskManager.deleteTask(task.id);

        // assert: check if a task can be deleted twice
        expect(taskManager.getAllTasks()).toHaveLength(0);
        expect(() => taskManager.deleteTask(task.id)).toThrow("Task not found");
    });
    
    test("complete a task twice", () =>{
        const task = taskManager.addTask("Visit the my brother");
        taskManager.completeTask(task.id);

        // assert: check if a task can be completed twice
        expect(taskManager.getCompletedTasks()).toHaveLength(1);
        expect(() => taskManager.completeTask(task.id)).not.toThrow();
        expect(taskManager.getCompletedTasks()).toHaveLength(1);
    });

    test("Checking the behavior when the task list is empty", () => {


        // assert: check if the task list is empty
        expect(taskManager.getAllTasks()).toHaveLength(0);
        expect(taskManager.getCompletedTasks()).toHaveLength(0);
        expect(() =>taskManager.deleteTask()).toThrow("Task not found");
        expect(() => taskManager.completeTask()).toThrow("Task not found")
    })
    

    test("complete task", ()=>{
        const task = taskManager.addTask("Walk a dog");
        const task1 = taskManager.addTask("take a nap");
        taskManager.completeTask(task.id);
        taskManager.getCompletedTasks(task.id)
        
        //assert: test the complete 
        expect(task.completed).toBe(true)
        expect(taskManager.completeTask).toHaveLength(1);
        expect(taskManager.getCompletedTasks()).toHaveLength(1);
    })

    test("delete a task not found", () =>{
        

        //assert: get an error if the task is not found
        expect(() => taskManager.deleteTask(12)).toThrow("Task not found");
    });
});