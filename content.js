// English and Chinese share one list across the home page, research index and CV.
const interests=[
  'How do algorithms learn and make decisions with limited information and computation? I study how dimension, feedback and randomness affect the speed of first-order methods. In inventory planning, I ask which details of a forecast are worth keeping when storage is limited. I’m also interested in how optimization shapes what a model learns.',
  '信息和计算资源有限时，算法如何学习、如何决策？我研究维数、反馈和随机性如何影响一阶算法的收敛速度。在库存决策中，我关心存储空间有限时，需求预测中的哪些细节值得保留。我也想弄清楚，优化过程如何影响模型最终学到的规律。'
]
const preprint={
  title:'Gradient Descent Beats the Silver Exponent in Fixed Dimension',
  url:'https://jianhaoma.github.io/assets/pdf/fixed_dim_gd_silver.pdf',
  authors:['Feite Yang and Jianhao Ma','杨非特、马鉴昊'],
  result:['We proved that for smooth convex problems in fixed dimension <i>d</i>, the optimal worst-case exponent for the last-iterate function gap of gradient descent with preset nonnegative step sizes exceeds the Silver exponent by 2<sup>−Θ(<i>d</i>)</sup>.',
    '我们证明，在任意固定维数 <i>d</i> 下求解光滑凸问题时，梯度下降法可用预设非负步长突破 Silver 指数。以末次迭代的函数值误差衡量，最坏情形收敛指数的最优增量为 2<sup>−Θ(<i>d</i>)</sup>。']
}
const entries=[
  {
    id:'dimension', kind:'research', art:'rays', ongoing:true,
    title:['Dimension and convergence','维数与收敛速度'],
    intro:['How does dimension limit the speed of first-order methods?','一阶算法的最优收敛速度如何随维数变化？'],
    summary:['I study whether adding a single dimension can change the optimal convergence exponent that gradient descent with preset step sizes can guarantee in the worst case. I use smooth convex interpolation to ask how many dimensions a hard instance needs.',
      '对于预设步长的梯度下降，多一个维度会改变最坏情形下的最优收敛指数吗？我正用光滑凸插值研究构造一个难例至少需要多少维。'],
    body:[
      ['A race against the worst case','最坏情形下能有多快？','heading'],
      ['Choose a schedule of nonnegative step sizes before seeing the objective. An adversary then picks a smooth convex function and a starting point. We bound the gradient Lipschitz constant and the initial distance to a minimizer by one. Which schedule minimizes the worst possible function gap after T steps?','在看到目标函数之前，先选定一组非负步长。随后，对手选择一个光滑凸函数和一个初始点。令梯度的 Lipschitz 常数和初始点到某个最优点的距离都不超过 1。怎样选步长，才能让 T 步后最坏情形下的函数值误差尽可能小？'],
      [preprint.result[0],preprint.result[1]],
      ['How much room does a hard instance need?','一个难例至少需要多少维？','heading'],
      ['On a line, crossing a minimizer twice takes the algorithm back to a side it has visited. Gradients there must respect the order of earlier observations. In a plane the path can turn, which gives an adversary more freedom. Every observation must still come from one function.','在直线上，连续两次跨过最优点，就会回到先前访问过的一侧。这里的梯度要与先前的观测满足同一套次序约束。在平面中，轨迹可以转弯。对手有了更多排列观测点的方式，但所有观测仍须来自同一个函数。'],
      ['In our lower bound, we arranged iterates along two families of rays. I am now working backwards. Given the step sizes and a target for the final error, what is the smallest dimension in which that error can occur?','在下界证明中，我们沿两族射线构造了难例。现在我想反过来问，给定步长序列和末次迭代的误差阈值，至少要多少维才能让误差达到这个阈值？'],
      ['I use smooth convex interpolation to test whether a proposed trajectory can come from a single objective. Must every minimal-dimensional hard instance contain a geometric structure like the two families of rays?','我正用光滑凸插值检验一条轨迹上的函数值和梯度能否由同一个目标函数实现。最低维的难例是否都具有与这两族射线相似的几何结构？'],
      ['What changes in one more dimension?','多一个维度，会有什么不同？','heading'],
      ['An extra direction may make one particular schedule easier to defeat. But the algorithm can choose a different schedule in the higher dimension. I’m studying when moving from <i>d</i> to <i>d</i> + 1 dimensions changes the best convergence exponent even after we optimize the schedule again.','多一个方向，或许就能为某张步长表构造出更难的例子。但到了更高维，算法也可以换一张步长表。我想知道，从 <i>d</i> 维到 <i>d</i> + 1 维，允许算法重新选择最优步长表后，收敛指数在什么情况下仍会改变？']
    ], related:'randomness'
  },
  {
    id:'randomness',kind:'research',art:'branches',ongoing:true,
    title:['Feedback and randomness','反馈与随机性'],
    intro:['Can a random schedule beat deterministic adaptive step sizes?','预先随机选步，能比根据全部反馈确定步长更快吗？'],
    summary:['In anytime gradient descent, I compare a schedule drawn at random in advance with deterministic rules that use all past function values and gradients. I ask whether randomization can improve the worst-case convergence exponent and how many random bits such an improvement would require.',
      '在不预设迭代次数的梯度下降中，我比较预先随机抽取的步长表与利用全部函数值和梯度历史的确定性选步规则。随机化能否提高最坏情形下的收敛指数？如果能，至少需要多少随机比特？'],
    body:[
      ['A run with no fixed horizon','事先不知道要走多少步','heading'],
      ['Suppose I run gradient descent on a smooth convex function. I have to choose the first step without knowing whether the run will last ten steps or ten million. In this setting, known as anytime gradient descent, the same rule must guarantee a bound on the error of the current iterate at every fixed time.','假设我用梯度下降求解一个光滑凸优化问题。迈出第一步时，我还不知道这次会走十步，还是一千万步。这就是所谓的 anytime 梯度下降。无论事先选定哪一步来检查当前迭代点，同一套规则都要给出误差保证。'],
      ['What can feedback tell us?','反馈能告诉我们什么？','heading'],
      ['One algorithm draws its entire step size schedule at random before it starts. Another picks each step size deterministically using every function value and gradient it has seen. I compare how fast their expected error can decay in the worst case.','一种算法在出发前随机抽取整张步长表。另一种算法利用迄今观测到的所有函数值和梯度，按确定性规则选出下一步的步长。我比较的是，在最坏情形下，两者的期望误差分别能以多快的速度下降。'],
      ['Imagine flipping a coin to choose between two schedules. The objective is fixed before the toss. Even if the two trajectories visit different points, all the values and gradients along both paths must come from the same function.','想象一下，抛一枚硬币，在两张步长表之间做选择。抛硬币之前，目标函数就已经确定了。即使两条轨迹经过不同的点，两条路径上的函数值和梯度也都必须来自同一个函数。'],
      ['If two possible objectives favor different next steps, a single observation might tell us which step to take. What if the two objectives still look identical at the moment we have to choose?','如果两个可能的目标函数各自偏好不同的步长，一次观测或许就能帮我们选对。可要是到了必须做选择的那一刻，这两个函数给出的反馈仍然完全一样呢？'],
      ['How many coin flips?','需要抛多少次硬币？','heading'],
      ['I count the random bits a rule needs through its first <i>T</i> steps. If randomization can improve the worst-case convergence exponent, how slowly can that count grow with <i>T</i> while preserving the advantage?','假设随机化能提高最坏情形下的收敛指数。为了保留这一优势，前 <i>T</i> 步至少需要多少个随机比特？这个数会怎样随 <i>T</i> 增长？']
    ],related:'decision'
  },
  {
    id:'decision',kind:'research',art:'boundary',ongoing:true,
    title:['Decision information geometry','决策信息几何'],
    intro:['How much information do we need to make a near-optimal decision?','做出足够好的决策，究竟需要知道多少信息？'],
    summary:['I study which distinctions between forecasts matter for inventory decisions. With a limited number of labels, when should we record a weak signal, and when should we describe a stronger signal more precisely?',
      '我研究需求预测中的哪些差异会影响库存决策。可用的标签数量有限时，什么时候值得记录一个较弱的信号，什么时候应当把较强的信号刻画得更精细？'],
    body:[
      ['Which details are worth keeping?','预测中该保留什么？','heading'],
      ['A store saves a demand forecast today and places its order tomorrow. Only then will it know the costs of running out and of stocking too much. The store can save each forecast only as one of a few labels. Which forecasts can safely share a label?','一家商店今天保存需求预测，明天才下单。到了明天，它才知道缺货和积压各要付出多大代价。如果只能从有限的标签中选一个来记录每份预测，哪些预测可以放心地归为一类？'],
      ['Where does the decision change?','决策在哪里发生变化？','heading'],
      ['Two quite different forecasts can lead to the same order. Near a boundary between two order quantities, a small change in the forecast may tip the decision. Yet when the two options cost almost the same, choosing the wrong one matters very little.','两份相差很大的预测，可能对应相同的订货量。在两种订货量的分界附近，预测稍有变化就可能让人改变主意。但如果两种选择的成本几乎一样，选错的代价也很小。'],
      ['With a fixed number of labels, I study when a weak signal is worth recording. If we later gain more storage, can we refine the old categories, or do we need to regroup the forecasts to make better decisions?','标签数量有限时，什么时候值得记录一个较弱的信号？如果日后有了更多存储空间，我们可以沿用旧分类、逐类细分吗？还是需要把原来的预测重新分组，才能做出更好的决策？'],
      ['A budget for mistakes','允许犯多大的错？','heading'],
      ['Let S be the state, A the action and ℓ(S, A) the loss. Someone who observes S in full can choose a best action for each state. The extra loss from choosing A instead is','用 S 表示状态，A 表示行动，ℓ(S, A) 表示损失。完全知情时，可以为每个状态选取最好的行动。选取 A 所多付出的代价是'],
      ['Δ(S, A) = ℓ(S, A) − minₐ ℓ(S, a)','Δ(S, A) = ℓ(S, A) − minₐ ℓ(S, a)','formula'],
      ['A related question concerns the information revealed by the action itself. For a fixed distribution of states, I consider all randomized decision rules whose expected extra loss is at most ε and ask for the smallest mutual information between state and action.','另一个相关问题是，行动本身需要透露多少有关状态的信息？给定状态分布，考虑所有使平均额外损失不超过 ε 的随机决策规则，求状态与行动之间的最小互信息。'],
      ['R(ε) = inf { I(S; A) ∣ E[Δ(S, A)] ≤ ε }','R(ε) = inf { I(S; A) ∣ E[Δ(S, A)] ≤ ε }','formula'],
      ['As ε shrinks, how does this quantity depend on the probability of landing near a decision boundary and on how quickly the cost of a mistake grows as we move away from it?','随着 ε 变小，R(ε) 如何变化？我想知道，边界附近的概率有多大，以及远离边界时选错的代价增长得有多快。这两点会怎样影响信息需求？']
    ],related:'network'
  },
  {
    id:'network',kind:'research',art:'orbit',ongoing:false,
    title:['Step sizes and implicit bias','步长与隐式偏好'],
    intro:['How does optimization shape what a model learns?','优化算法如何影响模型最终学到的规律？'],
    summary:['Even when two training runs fit the same data equally well, their predictions can differ. Starting with linear networks, I want to characterize which predictors are reachable by varying only the step sizes and when the resulting implicit bias improves generalization.',
      '即使训练误差相同，模型对新样本的预测也可能不同。我想从线性网络出发，刻画在数据和初始参数固定时，仅改变步长序列能够得到哪些预测函数，并研究这种隐式偏好何时有助于泛化。'],
    body:[
      ['A model small enough to solve by hand','从可以手算的模型开始','heading'],
      ['Let two scalar weights u and v predict their product. For a target a, write the residual as r = uv − a and the loss as r²/2. Gradient flow preserves the difference u² − v² because both squares have derivative −2uvr.','两个标量权重 u 和 v 的乘积作为预测。给定目标 a，记残差 r = uv − a，损失为 r²/2。梯度流下，两个平方项对时间的导数同为 −2uvr，所以差值 u² − v² 守恒。'],
      ['A discrete step','离散的一步','heading'],
      ['Update both weights simultaneously. With step size η the new weights are u′ = u − ηrv and v′ = v − ηru. Expanding the squares gives an exact identity.','同时更新两个权重。若步长为 η，新权重为 u′ = u − ηrv 和 v′ = v − ηru。展开平方就得到一个恒等式。'],
      ['u′² − v′² = (1 − η²r²)(u² − v²)','u′² − v′² = (1 − η²r²)(u² − v²)','formula'],
      ['The first-order terms cancel. The quadratic term can change the balance between layers even when the final product is still a. Different weights can therefore describe exactly the same predictor.','一次项抵消后，二次项足以改变两层权重之间的平衡。如果最终乘积都等于 a，权重虽然不同，给出的预测却完全一样。'],
      ['From weights to predictions','从权重到预测','heading'],
      ['Now suppose the training inputs span only part of the input space. Two linear networks that fit the data perfectly can disagree on a new input outside that span. With the data and initialization fixed, which predictors can we reach by changing only the step sizes? When does the resulting implicit bias help generalization?','再考虑训练样本只能张成输入空间一部分的情形。两个线性网络即使都能拟合全部训练样本，在这个子空间之外也可能给出不同的预测。固定数据和初始参数，只改变步长序列，能得到哪些预测函数？这种隐式偏好何时有助于泛化？']
    ],related:'atlas'
  }
]
